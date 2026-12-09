import type { IncomingMessage, ServerResponse } from 'http';
import { authenticateAdminRequest } from '../../server/auth.js';
import {
  deleteGalleryPhotoRecord,
  resetDefaultGalleryRecords,
  updateGalleryPhotoMetadataRecord,
  upsertGalleryPhotoRecord,
} from '../../server/firestoreStore.js';
import { getPathSegments, getQueryParams, readJsonBody, sendJson } from '../../server/http.js';
import { appendActivityLog } from '../../server/firestoreStore.js';
import { uploadGalleryImageToStorage } from '../../server/storageUpload.js';
import {
  VALID_GALLERY_CATEGORIES,
  sanitizeSafeId,
  sanitizeSafeImageUrl,
  sanitizeServerText,
} from '../../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const admin = await authenticateAdminRequest(req, res);
  if (!admin) return;

  const query = getQueryParams(req);
  const segments = getPathSegments(req);
  // Segments after /api/admin/gallery
  const galIdx = segments.indexOf('gallery');
  const tail = galIdx >= 0 ? segments[galIdx + 1] : undefined;

  const action = query.get('action') || (tail === 'upload' || tail === 'reset' ? tail : '');
  const idFromRoute = query.get('id') || (tail && tail !== 'upload' && tail !== 'reset' ? tail : '');

  try {
    if (req.method === 'POST' && action === 'upload') {
      const body = await readJsonBody(req, 10 * 1024 * 1024);
      if (typeof body.dataUrl !== 'string') {
        sendJson(res, 400, { error: 'Invalid image payload.' });
        return;
      }
      const photoIdHint = sanitizeSafeId(body.photoId, 64) || undefined;
      const uploaded = await uploadGalleryImageToStorage(body.dataUrl, photoIdHint);
      if (!uploaded) {
        sendJson(res, 400, {
          error: 'Unsupported image format or file exceeds 8 MB limit (JPG, PNG, WebP supported).',
        });
        return;
      }

      await appendActivityLog(
        admin.uid,
        'GALLERY_FILE_UPLOAD',
        uploaded.fileName,
        'Uploaded gallery asset to Firebase Storage'
      );

      sendJson(res, 201, {
        ok: true,
        imageUrl: uploaded.imageUrl,
        storagePath: uploaded.storagePath,
        fileName: uploaded.fileName,
      });
      return;
    }

    if (req.method === 'POST' && action === 'reset') {
      await resetDefaultGalleryRecords(admin.uid);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req, 64 * 1024);
      const id = sanitizeSafeId(body.id, 100) || `gal-${Date.now()}`;
      const title = sanitizeServerText(body.title, 120);
      const caption = sanitizeServerText(body.caption, 400);
      const category =
        typeof body.category === 'string' && VALID_GALLERY_CATEGORIES.has(body.category)
          ? (body.category as 'Chamber' | 'High Court' | 'Consultations' | 'Updates')
          : 'Chamber';
      const imageUrl = sanitizeSafeImageUrl(body.imageUrl);
      const storagePath = sanitizeServerText(body.storagePath, 300) || undefined;
      const alt = sanitizeServerText(body.alt, 180) || `${title} — ${category}`;
      const createdDate = sanitizeServerText(body.createdAt, 20).slice(0, 20) || undefined;

      if (!title || !imageUrl) {
        sendJson(res, 400, { error: 'Photo title and valid image URL are required.' });
        return;
      }

      const photo = await upsertGalleryPhotoRecord(
        {
          id,
          title,
          caption: caption || 'Added to Advocate Arun Alluri Chambers Gallery.',
          category,
          imageUrl,
          storagePath,
          alt,
          createdDate,
        },
        admin.uid
      );

      sendJson(res, 201, { ok: true, photo });
      return;
    }

    if (req.method === 'PATCH') {
      const id = sanitizeSafeId(idFromRoute, 100);
      if (!id) {
        sendJson(res, 400, { error: 'Photo ID is required.' });
        return;
      }

      const body = await readJsonBody(req, 64 * 1024);
      const title = sanitizeServerText(body.title, 120);
      const caption = sanitizeServerText(body.caption, 400);
      const category =
        typeof body.category === 'string' && VALID_GALLERY_CATEGORIES.has(body.category)
          ? (body.category as 'Chamber' | 'High Court' | 'Consultations' | 'Updates')
          : null;
      const alt = sanitizeServerText(body.alt, 180);
      const imageUrlFallback = sanitizeSafeImageUrl(body.imageUrl) || undefined;
      const createdDateFallback = sanitizeServerText(body.createdAt, 20) || undefined;

      if (!title) {
        sendJson(res, 400, { error: 'Photo title cannot be empty.' });
        return;
      }

      const photo = await updateGalleryPhotoMetadataRecord(
        id,
        { title, caption, category, alt, imageUrlFallback, createdDateFallback },
        admin.uid
      );
      if (!photo) {
        sendJson(res, 404, { error: 'Gallery photo not found.' });
        return;
      }

      sendJson(res, 200, { ok: true, photo });
      return;
    }

    if (req.method === 'DELETE') {
      const id = sanitizeSafeId(idFromRoute, 100);
      if (!id) {
        sendJson(res, 400, { error: 'Photo ID is required.' });
        return;
      }
      const isDefault = query.get('isDefault') === 'true';
      const deleted = await deleteGalleryPhotoRecord(id, isDefault, admin.uid);
      if (!deleted) {
        sendJson(res, 404, { error: 'Gallery photo not found.' });
        return;
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 405, { error: 'Method not allowed.' });
  } catch (err) {
    const errObj = err as { status?: number; message?: string };
    console.error('[ADMIN GALLERY] Error:', errObj?.message || err);
    sendJson(res, errObj?.status || 500, {
      error: 'Unable to update gallery right now.',
    });
  }
}
