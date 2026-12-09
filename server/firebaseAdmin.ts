import fs from 'fs';
import path from 'path';
import { cert, getApps, initializeApp, type App, type ServiceAccount } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage, type Storage } from 'firebase-admin/storage';

const ADMIN_APP_NAME = 'chambers-firebase-admin';

interface FirebaseAppletConfig {
  projectId?: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
}

interface ParsedServiceAccount extends ServiceAccount {
  project_id?: string;
  client_email?: string;
  private_key?: string;
}

let cachedConfig: FirebaseAppletConfig | null = null;
let cachedHasCredentials = false;

function readFirebaseAppletConfig(): FirebaseAppletConfig {
  if (cachedConfig) return cachedConfig;
  const candidates = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
    path.resolve(process.cwd(), '..', 'firebase-applet-config.json'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      try {
        cachedConfig = JSON.parse(fs.readFileSync(candidate, 'utf8')) as FirebaseAppletConfig;
        return cachedConfig;
      } catch (err) {
        console.error('[FIREBASE ADMIN] Failed parsing firebase-applet-config.json:', err);
      }
    }
  }
  cachedConfig = {};
  return cachedConfig;
}

function parseServiceAccountEnv(): ParsedServiceAccount | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();
  if (!raw) return null;

  const candidates = [raw];
  if (!raw.startsWith('{')) {
    try {
      candidates.push(Buffer.from(raw, 'base64').toString('utf8'));
    } catch {
      // Ignore base64 decode failure
    }
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as ParsedServiceAccount;
      if (parsed && (parsed.private_key || parsed.privateKey) && (parsed.client_email || parsed.clientEmail)) {
        if (typeof parsed.private_key === 'string') {
          parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
        }
        if (typeof parsed.privateKey === 'string') {
          parsed.privateKey = parsed.privateKey.replace(/\\n/g, '\n');
        }
        return parsed;
      }
    } catch {
      // Try next candidate
    }
  }

  console.error('[FIREBASE ADMIN] FIREBASE_SERVICE_ACCOUNT is present but could not be parsed as valid JSON.');
  return null;
}

export function getFirebaseRuntimeConfig(): {
  projectId: string;
  databaseId: string;
  storageBucket: string;
} {
  const fileConfig = readFirebaseAppletConfig();
  const serviceAccount = parseServiceAccountEnv();

  const projectId =
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    serviceAccount?.project_id?.trim() ||
    serviceAccount?.projectId?.trim() ||
    fileConfig.projectId?.trim() ||
    '';

  const databaseId =
    process.env.FIREBASE_DATABASE_ID?.trim() ||
    fileConfig.firestoreDatabaseId?.trim() ||
    '(default)';

  const storageBucket =
    process.env.FIREBASE_STORAGE_BUCKET?.trim() ||
    fileConfig.storageBucket?.trim() ||
    (projectId ? `${projectId}.firebasestorage.app` : '');

  return { projectId, databaseId, storageBucket };
}

export function getAdminApp(): App {
  const existing = getApps().find((a) => a.name === ADMIN_APP_NAME);
  if (existing) return existing;

  const { projectId, storageBucket } = getFirebaseRuntimeConfig();
  if (!projectId || projectId === 'remixed-project-id') {
    throw new Error('Firebase projectId is not configured.');
  }

  const serviceAccount = parseServiceAccountEnv();
  if (serviceAccount) {
    cachedHasCredentials = true;
    return initializeApp(
      {
        credential: cert(serviceAccount),
        projectId,
        storageBucket: storageBucket || undefined,
      },
      ADMIN_APP_NAME
    );
  }

  cachedHasCredentials = false;
  return initializeApp(
    {
      projectId,
      storageBucket: storageBucket || undefined,
    },
    ADMIN_APP_NAME
  );
}

export function hasServiceAccountCredentials(): boolean {
  getAdminApp();
  return cachedHasCredentials;
}

export function getAdminAuth(): Auth {
  return getAuth(getAdminApp());
}

export function getAdminDb(): Firestore {
  const app = getAdminApp();
  const { databaseId } = getFirebaseRuntimeConfig();
  if (databaseId && databaseId !== '(default)') {
    return getFirestore(app, databaseId);
  }
  return getFirestore(app);
}

export function getAdminBucket() {
  const app = getAdminApp();
  const storage: Storage = getStorage(app);
  const { storageBucket } = getFirebaseRuntimeConfig();
  if (!storageBucket) {
    throw new Error('Firebase storageBucket is not configured.');
  }
  return storage.bucket(storageBucket);
}
