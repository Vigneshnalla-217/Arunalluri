import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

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

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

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
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<VerifiedAdminSession | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const popupFlowActiveRef = useRef(false);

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

  useEffect(() => {
    void getRedirectResult(auth).catch((err) => {
      setAuthError(formatFirebaseAuthError(err));
    });

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (popupFlowActiveRef.current && user) {
        return;
      }

      if (!user) {
        setFirebaseUser(null);
        setAdminUser(null);
        setAuthReady(true);
        return;
      }

      try {
        const verified = await verifyWithBackend(user, false);
        setFirebaseUser(user);
        setAdminUser(verified);
        setAuthError(null);
      } catch (err) {
        await signOut(auth).catch(() => undefined);
        setFirebaseUser(null);
        setAdminUser(null);
        setAuthError(err instanceof Error && err.message === 'Access denied' ? 'Access denied' : null);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, [verifyWithBackend]);

  const signInAdmin = useCallback(async (): Promise<boolean> => {
    if (popupFlowActiveRef.current) return false;
    popupFlowActiveRef.current = true;
    setIsSigningIn(true);
    setAuthError(null);

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const user = credential.user;

      const verified = await verifyWithBackend(user, true);
      setFirebaseUser(user);
      setAdminUser(verified);
      setAuthError(null);
      return true;
    } catch (err: unknown) {
      await signOut(auth).catch(() => undefined);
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
    await signOut(auth);
    setFirebaseUser(null);
    setAdminUser(null);
  }, []);

  const getAdminIdToken = useCallback(async (): Promise<string | null> => {
    if (!auth.currentUser) return null;
    return await auth.currentUser.getIdToken();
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
