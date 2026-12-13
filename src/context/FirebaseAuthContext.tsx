import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Auth, GoogleAuthProvider, User } from 'firebase/auth';

export interface VerifiedAdminSession {
  uid: string;
}

interface FirebaseAuthContextValue {
  authReady: boolean;
  firebaseUser: User | null;
  adminUser: VerifiedAdminSession | null;
  isAdmin: boolean;
  isSigningIn: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInAdmin: () => Promise<boolean>;
  signOutAdmin: () => Promise<void>;
  getAdminIdToken: () => Promise<string | null>;
}

const ADMIN_HINT_KEY = 'aa_admin_hint';

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

interface LoadedFirebaseClient {
  auth: Auth;
  googleProvider: GoogleAuthProvider;
  getRedirectResult: typeof import('firebase/auth').getRedirectResult;
  onAuthStateChanged: typeof import('firebase/auth').onAuthStateChanged;
  signInWithPopup: typeof import('firebase/auth').signInWithPopup;
  signOut: typeof import('firebase/auth').signOut;
}

let cachedFirebaseLoader: Promise<LoadedFirebaseClient> | null = null;

function loadFirebaseAuthClient(): Promise<LoadedFirebaseClient> {
  if (!cachedFirebaseLoader) {
    cachedFirebaseLoader = Promise.all([
      import('firebase/auth'),
      import('../lib/firebase'),
    ]).then(([authMod, libMod]) => ({
      auth: libMod.auth,
      googleProvider: libMod.googleProvider,
      getRedirectResult: authMod.getRedirectResult,
      onAuthStateChanged: authMod.onAuthStateChanged,
      signInWithPopup: authMod.signInWithPopup,
      signOut: authMod.signOut,
    }));
  }
  return cachedFirebaseLoader;
}

function hasAdminHint(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(ADMIN_HINT_KEY) === '1';
  } catch {
    return false;
  }
}

function setAdminHint(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (enabled) {
      window.localStorage.setItem(ADMIN_HINT_KEY, '1');
    } else {
      window.localStorage.removeItem(ADMIN_HINT_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browsers
  }
}

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.startsWith('/admin');
}

function formatFirebaseAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before completion. Please try again.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Allow popups for this site and try again.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in request was cancelled. Please click Sign in with Google once.';
    case 'auth/network-request-failed':
      return 'Network error during Google Sign-In. Please check your connection and try again.';
    case 'auth/unauthorized-domain':
    case 'auth/operation-not-allowed':
    case 'auth/internal-error':
      return 'Google Sign-In could not be completed in this browser window. Please allow popups/cookies or try again.';
    default:
      return err instanceof Error && err.message === 'Access denied'
        ? 'Access denied'
        : 'Unable to complete sign-in. Please try again.';
  }
}

export const FirebaseAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(() => !isAdminPath() && !hasAdminHint());
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<VerifiedAdminSession | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const popupFlowActiveRef = useRef(false);
  const authSubscribedRef = useRef(false);
  const clientRef = useRef<LoadedFirebaseClient | null>(null);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  const verifyWithBackend = useCallback(
    async (user: User, forceRefresh = false): Promise<VerifiedAdminSession> => {
      const token = await user.getIdToken(forceRefresh);
      const res = await fetch('/api/admin/me', {
        headers: { Authorization: `Bearer ${token}` },
      });

      const rawText = await res.text();
      let payload: {
        authorized?: boolean;
        customClaimGranted?: boolean;
        error?: string;
      } = {};
      try {
        payload = rawText ? (JSON.parse(rawText) as typeof payload) : {};
      } catch {
        throw new Error('Unable to verify administrator access.');
      }

      if (res.status === 403) {
        throw new Error('Access denied');
      }

      if (!res.ok || !payload.authorized) {
        throw new Error(payload.error || 'Access denied');
      }

      if (payload.customClaimGranted) {
        await user.getIdToken(true).catch(() => undefined);
      }

      return { uid: user.uid };
    },
    []
  );

  const initFirebaseAuth = useCallback(async () => {
    if (authSubscribedRef.current) return;
    authSubscribedRef.current = true;
    setAuthReady(false);

    try {
      const client = await loadFirebaseAuthClient();
      clientRef.current = client;

      void client.getRedirectResult(client.auth).catch((err) => {
        setAuthError(formatFirebaseAuthError(err));
      });

      unsubscribeRef.current = client.onAuthStateChanged(client.auth, async (user) => {
        if (popupFlowActiveRef.current && user) {
          return;
        }

        if (!user) {
          setAdminHint(false);
          setFirebaseUser(null);
          setAdminUser(null);
          setAuthReady(true);
          return;
        }

        try {
          const verified = await verifyWithBackend(user, false);
          setAdminHint(true);
          setFirebaseUser(user);
          setAdminUser(verified);
          setAuthError(null);
        } catch (err) {
          await client.signOut(client.auth).catch(() => undefined);
          setAdminHint(false);
          setFirebaseUser(null);
          setAdminUser(null);
          setAuthError(
            err instanceof Error && err.message === 'Access denied' ? 'Access denied' : null
          );
        } finally {
          setAuthReady(true);
        }
      });
    } catch {
      authSubscribedRef.current = false;
      setAuthReady(true);
    }
  }, [verifyWithBackend]);

  useEffect(() => {
    if (isAdminPath() || hasAdminHint()) {
      void initFirebaseAuth();
    }

    const onRouteCheck = () => {
      if ((isAdminPath() || hasAdminHint()) && !authSubscribedRef.current) {
        void initFirebaseAuth();
      }
    };

    window.addEventListener('popstate', onRouteCheck);
    window.addEventListener('chambers-route-change', onRouteCheck);

    return () => {
      window.removeEventListener('popstate', onRouteCheck);
      window.removeEventListener('chambers-route-change', onRouteCheck);
      unsubscribeRef.current?.();
      unsubscribeRef.current = null;
    };
  }, [initFirebaseAuth]);

  const signInAdmin = useCallback(async (): Promise<boolean> => {
    if (popupFlowActiveRef.current) return false;
    popupFlowActiveRef.current = true;
    setIsSigningIn(true);
    setAuthError(null);

    try {
      const client = clientRef.current ?? (await loadFirebaseAuthClient());
      clientRef.current = client;

      const credential = await client.signInWithPopup(client.auth, client.googleProvider);
      const user = credential.user;

      const verified = await verifyWithBackend(user, true);
      setAdminHint(true);
      setFirebaseUser(user);
      setAdminUser(verified);
      setAuthError(null);
      return true;
    } catch (err: unknown) {
      const client = clientRef.current;
      if (client) {
        await client.signOut(client.auth).catch(() => undefined);
      }
      setAdminHint(false);
      setFirebaseUser(null);
      setAdminUser(null);
      setAuthError(formatFirebaseAuthError(err));
      return false;
    } finally {
      popupFlowActiveRef.current = false;
      setIsSigningIn(false);
      setAuthReady(true);
    }
  }, [verifyWithBackend]);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    setAdminHint(false);
    const client = clientRef.current;
    if (client) {
      await client.signOut(client.auth);
    }
    setFirebaseUser(null);
    setAdminUser(null);
  }, []);

  const getAdminIdToken = useCallback(async (): Promise<string | null> => {
    const client = clientRef.current ?? (hasAdminHint() || isAdminPath() ? await loadFirebaseAuthClient() : null);
    if (!client?.auth.currentUser) return null;
    return await client.auth.currentUser.getIdToken();
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return (
    <FirebaseAuthContext.Provider
      value={{
        authReady,
        firebaseUser,
        adminUser,
        isAdmin: Boolean(adminUser && firebaseUser),
        isSigningIn,
        authError,
        clearAuthError,
        signInAdmin,
        signOutAdmin,
        getAdminIdToken,
      }}
    >
      {children}
    </FirebaseAuthContext.Provider>
  );
};

export function useFirebaseAuth(): FirebaseAuthContextValue {
  const ctx = useContext(FirebaseAuthContext);
  if (!ctx) {
    throw new Error('useFirebaseAuth must be used inside FirebaseAuthProvider');
  }
  return ctx;
}
