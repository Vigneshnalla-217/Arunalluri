import crypto from 'crypto';
import { getAdminBucket, getFirebaseRuntimeConfig } from './firebaseAdmin.js';

export interface UploadedGalleryAsset {
  fileName: string;
  storagePath: string;
  imageUrl: string;
}

const MIME_BY_EXT: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
};

export async function uploadGalleryImageToStorage(
  dataUrl: string,
  photoIdHint?: string
): Promise<UploadedGalleryAsset | null> {
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/i);
  if (!match) return null;

  const rawExt = match[1].toLowerCase();
  const ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
  const contentType = MIME_BY_EXT[rawExt] || 'image/jpeg';
  const buffer = Buffer.from(match[2], 'base64');

  if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) {
    return null;
  }

  const safeFolder =
    (photoIdHint || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) ||
    `gal-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
  const fileName = `photo-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const storagePath = `gallery/${safeFolder}/${fileName}`;
  const downloadToken = crypto.randomUUID();

  const bucket = getAdminBucket();
  const file = bucket.file(storagePath);

  await file.save(buffer, {
    resumable: false,
    contentType,
    metadata: {
      cacheControl: 'public, max-age=31536000',
      metadata: {
        firebaseStorageDownloadTokens: downloadToken,
      },
    },
  });

  const { storageBucket } = getFirebaseRuntimeConfig();
  const encodedPath = encodeURIComponent(storagePath);
  const imageUrl = `https://firebasestorage.googleapis.com/v0/b/${storageBucket}/o/${encodedPath}?alt=media&token=${downloadToken}`;

  return {
    fileName,
    storagePath,
    imageUrl,
  };
}

export async function deleteGalleryImageFromStorage(storagePath?: string): Promise<void> {
  if (!storagePath || !storagePath.startsWith('gallery/')) return;
  try {
    const bucket = getAdminBucket();
    await bucket.file(storagePath).delete({ ignoreNotFound: true });
  } catch (err) {
    console.warn('[STORAGE] Failed deleting gallery asset:', storagePath, err);
  }
}
