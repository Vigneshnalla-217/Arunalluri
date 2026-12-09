import type { IncomingMessage, ServerResponse } from 'http';
import { authenticateAdminRequest } from '../../server/auth.js';
import { deleteEnquiryRecord, updateEnquiryRecord } from '../../server/firestoreStore.js';
import { getPathSegments, getQueryParams, readJsonBody, sendJson } from '../../server/http.js';
import {
  ALLOWED_ENQUIRY_STATUSES,
  sanitizeSafeId,
  sanitizeServerText,
  type EnquiryStatus,
} from '../../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const admin = await authenticateAdminRequest(req, res);
  if (!admin) return;

  const query = getQueryParams(req);
  const segments = getPathSegments(req);
  const enqIdx = segments.indexOf('enquiries');
  const tailId = enqIdx >= 0 ? segments[enqIdx + 1] : undefined;
  const id = sanitizeSafeId(query.get('id') || tailId, 100);

  if (!id) {
    sendJson(res, 400, { error: 'Enquiry ID is required.' });
    return;
  }

  try {
    if (req.method === 'PATCH') {
      const body = await readJsonBody(req, 32 * 1024);
      const nextStatus =
        typeof body.status === 'string' && ALLOWED_ENQUIRY_STATUSES.has(body.status as EnquiryStatus)
          ? (body.status as EnquiryStatus)
          : null;

      if (!nextStatus) {
        sendJson(res, 400, { error: 'Invalid enquiry status.' });
        return;
      }

      const adminNotes =
        typeof body.adminNotes === 'string' ? sanitizeServerText(body.adminNotes, 1000) : undefined;

      const updated = await updateEnquiryRecord(id, nextStatus, adminNotes, admin.uid);
      if (!updated) {
        sendJson(res, 404, { error: 'Enquiry not found.' });
        return;
      }

      sendJson(res, 200, { ok: true, enquiry: updated });
      return;
    }

    if (req.method === 'DELETE') {
      const deleted = await deleteEnquiryRecord(id, admin.uid);
      if (!deleted) {
        sendJson(res, 404, { error: 'Enquiry not found.' });
        return;
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 405, { error: 'Method not allowed.' });
  } catch (err) {
    const errObj = err as { status?: number; message?: string };
    console.error('[ADMIN ENQUIRIES] Error:', errObj?.message || err);
    sendJson(res, errObj?.status || 500, {
      error: 'Unable to update consultation enquiry.',
    });
  }
}
