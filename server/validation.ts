export const VALID_GALLERY_CATEGORIES = new Set([
  'Chamber',
  'High Court',
  'Consultations',
  'Updates',
]);

export type EnquiryStatus = 'new' | 'reviewed' | 'scheduled' | 'closed';

export const ALLOWED_ENQUIRY_STATUSES = new Set<EnquiryStatus>([
  'new',
  'reviewed',
  'scheduled',
  'closed',
]);

export function sanitizeServerText(value: unknown, maxLength = 1000): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeSafeId(value: unknown, maxLength = 100): string {
  return sanitizeServerText(value, maxLength).replace(/[^a-zA-Z0-9_-]/g, '');
}

export function sanitizeSlug(value: unknown, fallbackTitle = ''): string {
  const raw = sanitizeServerText(value, 120) || fallbackTitle;
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

export function sanitizeSafeImageUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 2048) return '';
  if (trimmed.startsWith('/assets/')) {
    return trimmed.replace(/[\u0000-\u001F\u007F]/g, '');
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

export function normalizeIndianPhone(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  return null;
}

export function formatCsvCell(value: unknown): string {
  const raw = value == null ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}
