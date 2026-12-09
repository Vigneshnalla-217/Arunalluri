import crypto from 'crypto';
import { Timestamp } from 'firebase-admin/firestore';
import { getAdminDb, hasServiceAccountCredentials } from './firebaseAdmin.js';
import { deleteGalleryImageFromStorage } from './storageUpload.js';
import type { EnquiryStatus } from './validation.js';

export interface ConsultationEnquiry {
  id: string;
  referenceCode: string;
  name: string;
  phone: string;
  email?: string;
  matterId: string;
  matterLabel: string;
  modeId: string;
  modeLabel: string;
  preferredTimeId: string;
  preferredTimeLabel: string;
  preferredDate?: string;
  description: string;
  reminderOptIn: boolean;
  consentAccepted: boolean;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServerGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'Chamber' | 'High Court' | 'Consultations' | 'Updates';
  imageUrl: string;
  storagePath?: string;
  alt?: string;
  createdAt: string;
  updatedAt: string;
  isDefaultOverride?: boolean;
}

export interface ServerArticle {
  slug: string;
  categoryEn: string;
  categoryTe: string;
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  summaryTe: string;
  bodyEn: string;
  bodyTe: string;
  publishedLabel: string;
  readTime: string;
  updatedAt: string;
}

export interface ServerFaq {
  id: string;
  areaTitleEn: string;
  questionEn: string;
  questionTe: string;
  answerEn: string;
  answerTe: string;
  updatedAt: string;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  target: string;
  detail?: string;
  createdAt: string;
}

function isoFromField(value: unknown, fallback = new Date().toISOString()): string {
  if (typeof value === 'string' && value.trim()) return value.trim();
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as Timestamp).toDate === 'function') {
    return (value as Timestamp).toDate().toISOString();
  }
  return fallback;
}

export function generateConsultationReference(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `AA-CONS-${year}-${suffix}`;
}

export function ensureFirestoreReady(): void {
  if (!hasServiceAccountCredentials()) {
    const err = new Error('Database service credentials are not configured on this server.');
    (err as Error & { status?: number; code?: string }).status = 503;
    (err as Error & { status?: number; code?: string }).code = 'DB_NOT_CONFIGURED';
    throw err;
  }
}

export async function listPublicGallery(): Promise<{
  photos: ServerGalleryPhoto[];
  hiddenDefaultIds: string[];
}> {
  if (!hasServiceAccountCredentials()) {
    return { photos: [], hiddenDefaultIds: [] };
  }
  try {
    const db = getAdminDb();
    const [photoSnap, hiddenSnap] = await Promise.all([
      db.collection('gallery_photos').limit(150).get(),
      db.collection('gallery_hidden').limit(100).get(),
    ]);

    const photos: ServerGalleryPhoto[] = photoSnap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: String(data.id || docSnap.id),
        title: String(data.title || 'Chamber Update'),
        caption: String(data.caption || ''),
        category:
          data.category === 'High Court' ||
          data.category === 'Consultations' ||
          data.category === 'Updates'
            ? data.category
            : 'Chamber',
        imageUrl: String(data.imageUrl || ''),
        storagePath: typeof data.storagePath === 'string' ? data.storagePath : undefined,
        alt: typeof data.alt === 'string' ? data.alt : undefined,
        createdAt: String(data.createdDate || new Date().toISOString().slice(0, 10)),
        updatedAt: isoFromField(data.serverUpdatedAt),
        isDefaultOverride: Boolean(data.isDefaultOverride),
      };
    });

    photos.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const hiddenDefaultIds = hiddenSnap.docs.map((d) => String(d.data().photoId || d.id));
    return { photos, hiddenDefaultIds };
  } catch (err) {
    console.warn('[FIRESTORE] listPublicGallery fallback:', (err as Error)?.message || err);
    return { photos: [], hiddenDefaultIds: [] };
  }
}

export async function listPublicContent(): Promise<{
  articles: ServerArticle[];
  faqs: ServerFaq[];
}> {
  if (!hasServiceAccountCredentials()) {
    return { articles: [], faqs: [] };
  }
  try {
    const db = getAdminDb();
    const [artSnap, faqSnap] = await Promise.all([
      db.collection('site_articles').limit(100).get(),
      db.collection('site_faqs').limit(100).get(),
    ]);

    const articles: ServerArticle[] = artSnap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        slug: String(data.slug || docSnap.id),
        categoryEn: String(data.categoryEn || 'Legal Procedure'),
        categoryTe: String(data.categoryTe || data.categoryEn || 'చట్టపరమైన ప్రక్రియ'),
        titleEn: String(data.titleEn || ''),
        titleTe: String(data.titleTe || data.titleEn || ''),
        summaryEn: String(data.summaryEn || ''),
        summaryTe: String(data.summaryTe || data.summaryEn || ''),
        bodyEn: String(data.bodyEn || ''),
        bodyTe: String(data.bodyTe || data.bodyEn || ''),
        publishedLabel: String(data.publishedLabel || ''),
        readTime: String(data.readTime || '4 min read'),
        updatedAt: isoFromField(data.serverUpdatedAt),
      };
    });
    articles.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    const faqs: ServerFaq[] = faqSnap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: String(data.id || docSnap.id),
        areaTitleEn: String(data.areaTitleEn || 'General Practice'),
        questionEn: String(data.questionEn || ''),
        questionTe: String(data.questionTe || data.questionEn || ''),
        answerEn: String(data.answerEn || ''),
        answerTe: String(data.answerTe || data.answerEn || ''),
        updatedAt: isoFromField(data.serverUpdatedAt),
      };
    });
    faqs.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    return { articles, faqs };
  } catch (err) {
    console.warn('[FIRESTORE] listPublicContent fallback:', (err as Error)?.message || err);
    return { articles: [], faqs: [] };
  }
}

export async function appendActivityLog(
  actorUid: string,
  action: string,
  target: string,
  detail?: string
): Promise<ActivityLogEntry> {
  const id = `log-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
  const nowIso = new Date().toISOString();
  const entry: ActivityLogEntry = {
    id,
    action,
    target,
    detail,
    createdAt: nowIso,
  };

  if (hasServiceAccountCredentials()) {
    const db = getAdminDb();
    await db.collection('admin_logs').doc(id).set({
      id,
      actorUid,
      action,
      target,
      ...(detail ? { detail } : {}),
      createdDate: nowIso.slice(0, 10),
      serverCreatedAt: Timestamp.now(),
    });
  }
  return entry;
}

export async function createConsultationEnquiry(input: {
  name: string;
  phone: string;
  phoneNormalized: string;
  email?: string;
  matterId: string;
  matterLabel: string;
  modeId: string;
  modeLabel: string;
  preferredTimeId: string;
  preferredTimeLabel: string;
  preferredDate?: string;
  description: string;
  reminderOptIn: boolean;
  consentAccepted: boolean;
}): Promise<{ duplicate: boolean; referenceCode: string; createdAt: string }> {
  ensureFirestoreReady();
  const db = getAdminDb();

  // Dedupe within last 5 minutes for same normalized phone + matter + summary
  const fiveMinAgo = Date.now() - 5 * 60_000;
  const recentSnap = await db
    .collection('consultations')
    .where('phoneNormalized', '==', input.phoneNormalized)
    .limit(10)
    .get();

  for (const docSnap of recentSnap.docs) {
    const item = docSnap.data();
    const createdAtMs = new Date(isoFromField(item.createdAt)).getTime();
    if (
      item.matterId === input.matterId &&
      item.description === input.description &&
      createdAtMs >= fiveMinAgo
    ) {
      return {
        duplicate: true,
        referenceCode: String(item.referenceCode),
        createdAt: isoFromField(item.createdAt),
      };
    }
  }

  const nowIso = new Date().toISOString();
  const referenceCode = generateConsultationReference();
  const id = `enq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;

  await db.collection('consultations').doc(id).set({
    id,
    referenceCode,
    name: input.name,
    phone: input.phone,
    phoneNormalized: input.phoneNormalized,
    ...(input.email ? { email: input.email } : {}),
    matterId: input.matterId,
    matterLabel: input.matterLabel,
    modeId: input.modeId,
    modeLabel: input.modeLabel,
    preferredTimeId: input.preferredTimeId,
    preferredTimeLabel: input.preferredTimeLabel,
    ...(input.preferredDate ? { preferredDate: input.preferredDate } : {}),
    description: input.description,
    reminderOptIn: input.reminderOptIn,
    consentAccepted: input.consentAccepted,
    status: 'new',
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  return { duplicate: false, referenceCode, createdAt: nowIso };
}

export async function lookupConsultationStatus(
  referenceCode: string,
  phoneNormalized: string
): Promise<{
  referenceCode: string;
  status: EnquiryStatus;
  matterLabel: string;
  modeLabel: string;
  preferredTimeLabel: string;
  preferredDate?: string;
  createdAt: string;
  updatedAt: string;
} | null> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const snap = await db
    .collection('consultations')
    .where('referenceCode', '==', referenceCode.toUpperCase())
    .where('phoneNormalized', '==', phoneNormalized)
    .limit(1)
    .get();

  if (snap.empty) return null;
  const data = snap.docs[0].data();
  const status: EnquiryStatus =
    data.status === 'reviewed' || data.status === 'scheduled' || data.status === 'closed'
      ? data.status
      : 'new';

  return {
    referenceCode: String(data.referenceCode),
    status,
    matterLabel: String(data.matterLabel || 'Legal Consultation'),
    modeLabel: String(data.modeLabel || 'Chamber Visit'),
    preferredTimeLabel: String(data.preferredTimeLabel || ''),
    preferredDate: typeof data.preferredDate === 'string' ? data.preferredDate : undefined,
    createdAt: isoFromField(data.createdAt),
    updatedAt: isoFromField(data.updatedAt),
  };
}

export async function getAdminOverviewData(): Promise<{
  enquiries: ConsultationEnquiry[];
  galleryPhotos: ServerGalleryPhoto[];
  hiddenDefaultIds: string[];
  articles: ServerArticle[];
  faqs: ServerFaq[];
  activityLogs: ActivityLogEntry[];
}> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const [enqSnap, gallery, content, logsSnap] = await Promise.all([
    db.collection('consultations').orderBy('createdAt', 'desc').limit(250).get(),
    listPublicGallery(),
    listPublicContent(),
    db.collection('admin_logs').orderBy('serverCreatedAt', 'desc').limit(150).get(),
  ]);

  const enquiries: ConsultationEnquiry[] = enqSnap.docs.map((d) => {
    const data = d.data();
    return {
      id: String(data.id || d.id),
      referenceCode: String(data.referenceCode || ''),
      name: String(data.name || ''),
      phone: String(data.phone || ''),
      email: typeof data.email === 'string' ? data.email : undefined,
      matterId: String(data.matterId || 'other'),
      matterLabel: String(data.matterLabel || 'Legal Matter'),
      modeId: String(data.modeId || 'chamber'),
      modeLabel: String(data.modeLabel || 'Chamber Visit'),
      preferredTimeId: String(data.preferredTimeId || 'evening'),
      preferredTimeLabel: String(data.preferredTimeLabel || 'Evening'),
      preferredDate: typeof data.preferredDate === 'string' ? data.preferredDate : undefined,
      description: String(data.description || ''),
      reminderOptIn: Boolean(data.reminderOptIn),
      consentAccepted: Boolean(data.consentAccepted),
      status:
        data.status === 'reviewed' || data.status === 'scheduled' || data.status === 'closed'
          ? data.status
          : 'new',
      adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : undefined,
      createdAt: isoFromField(data.createdAt),
      updatedAt: isoFromField(data.updatedAt),
    };
  });

  const activityLogs: ActivityLogEntry[] = logsSnap.docs.map((d) => {
    const data = d.data();
    return {
      id: String(data.id || d.id),
      action: String(data.action || ''),
      target: String(data.target || ''),
      detail: typeof data.detail === 'string' ? data.detail : undefined,
      createdAt: isoFromField(data.serverCreatedAt, String(data.createdDate || '')),
    };
  });

  return {
    enquiries,
    galleryPhotos: gallery.photos,
    hiddenDefaultIds: gallery.hiddenDefaultIds,
    articles: content.articles,
    faqs: content.faqs,
    activityLogs,
  };
}

export async function updateEnquiryRecord(
  id: string,
  status: EnquiryStatus,
  adminNotes: string | undefined,
  actorUid: string
): Promise<ConsultationEnquiry | null> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('consultations').doc(id);
  const snap = await ref.get();
  if (!snap.exists) return null;

  const existing = snap.data()!;
  const updatedAt = new Date().toISOString();
  const nextNotes = adminNotes !== undefined ? adminNotes : existing.adminNotes;

  await ref.update({
    status,
    ...(nextNotes !== undefined ? { adminNotes: nextNotes } : {}),
    updatedAt,
  });

  await appendActivityLog(
    actorUid,
    'ENQUIRY_STATUS_UPDATE',
    String(existing.referenceCode || id),
    `Status set to "${status}"`
  );

  return {
    id: String(existing.id || id),
    referenceCode: String(existing.referenceCode || ''),
    name: String(existing.name || ''),
    phone: String(existing.phone || ''),
    email: typeof existing.email === 'string' ? existing.email : undefined,
    matterId: String(existing.matterId || ''),
    matterLabel: String(existing.matterLabel || ''),
    modeId: String(existing.modeId || ''),
    modeLabel: String(existing.modeLabel || ''),
    preferredTimeId: String(existing.preferredTimeId || ''),
    preferredTimeLabel: String(existing.preferredTimeLabel || ''),
    preferredDate: typeof existing.preferredDate === 'string' ? existing.preferredDate : undefined,
    description: String(existing.description || ''),
    reminderOptIn: Boolean(existing.reminderOptIn),
    consentAccepted: Boolean(existing.consentAccepted),
    status,
    adminNotes: typeof nextNotes === 'string' ? nextNotes : undefined,
    createdAt: isoFromField(existing.createdAt),
    updatedAt,
  };
}

export async function deleteEnquiryRecord(id: string, actorUid: string): Promise<boolean> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('consultations').doc(id);
  const snap = await ref.get();
  if (!snap.exists) return false;
  const refCode = String(snap.data()?.referenceCode || id);
  await ref.delete();
  await appendActivityLog(actorUid, 'ENQUIRY_DELETE', refCode);
  return true;
}

export async function upsertGalleryPhotoRecord(
  input: {
    id: string;
    title: string;
    caption: string;
    category: 'Chamber' | 'High Court' | 'Consultations' | 'Updates';
    imageUrl: string;
    storagePath?: string;
    alt: string;
    createdDate?: string;
    isDefaultOverride?: boolean;
  },
  actorUid: string
): Promise<ServerGalleryPhoto> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('gallery_photos').doc(input.id);
  const snap = await ref.get();
  const nowIso = new Date().toISOString();
  const createdDate = snap.exists
    ? String(snap.data()?.createdDate || nowIso.slice(0, 10))
    : input.createdDate || nowIso.slice(0, 10);

  await ref.set({
    id: input.id,
    title: input.title,
    caption: input.caption,
    category: input.category,
    imageUrl: input.imageUrl,
    ...(input.storagePath ? { storagePath: input.storagePath } : {}),
    alt: input.alt,
    createdDate,
    authorUid: actorUid,
    ...(input.isDefaultOverride ? { isDefaultOverride: true } : {}),
    serverUpdatedAt: Timestamp.now(),
  });

  if (input.isDefaultOverride) {
    await db.collection('gallery_hidden').doc(input.id).set({
      photoId: input.id,
      hiddenByUid: actorUid,
      serverUpdatedAt: Timestamp.now(),
    });
  }

  await appendActivityLog(
    actorUid,
    'GALLERY_PHOTO_PUBLISH',
    input.title,
    `Category: ${input.category}`
  );

  return {
    id: input.id,
    title: input.title,
    caption: input.caption,
    category: input.category,
    imageUrl: input.imageUrl,
    storagePath: input.storagePath,
    alt: input.alt,
    createdAt: createdDate,
    updatedAt: nowIso,
    isDefaultOverride: input.isDefaultOverride,
  };
}

export async function updateGalleryPhotoMetadataRecord(
  id: string,
  input: {
    title: string;
    caption: string;
    category: 'Chamber' | 'High Court' | 'Consultations' | 'Updates' | null;
    alt: string;
    imageUrlFallback?: string;
    createdDateFallback?: string;
  },
  actorUid: string
): Promise<ServerGalleryPhoto | null> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('gallery_photos').doc(id);
  const snap = await ref.get();

  if (!snap.exists) {
    if (!input.imageUrlFallback) return null;
    return upsertGalleryPhotoRecord(
      {
        id,
        title: input.title,
        caption: input.caption,
        category: input.category || 'Chamber',
        imageUrl: input.imageUrlFallback,
        alt: input.alt || `${input.title} — ${input.category || 'Chamber'}`,
        createdDate: input.createdDateFallback,
        isDefaultOverride: true,
      },
      actorUid
    );
  }

  const existing = snap.data()!;
  const nextCategory = input.category || existing.category || 'Chamber';
  const nextAlt = input.alt || `${input.title} — ${nextCategory}`;
  const nowIso = new Date().toISOString();

  await ref.update({
    title: input.title,
    caption: input.caption,
    category: nextCategory,
    alt: nextAlt,
    authorUid: actorUid,
    serverUpdatedAt: Timestamp.now(),
  });

  await appendActivityLog(actorUid, 'GALLERY_PHOTO_EDIT', input.title, `Photo ID: ${id}`);

  return {
    id,
    title: input.title,
    caption: input.caption,
    category: nextCategory,
    imageUrl: String(existing.imageUrl || ''),
    storagePath: typeof existing.storagePath === 'string' ? existing.storagePath : undefined,
    alt: nextAlt,
    createdAt: String(existing.createdDate || nowIso.slice(0, 10)),
    updatedAt: nowIso,
  };
}

export async function deleteGalleryPhotoRecord(
  id: string,
  isDefault: boolean,
  actorUid: string
): Promise<boolean> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('gallery_photos').doc(id);
  const snap = await ref.get();

  if (snap.exists) {
    const existing = snap.data()!;
    if (typeof existing.storagePath === 'string') {
      await deleteGalleryImageFromStorage(existing.storagePath);
    }
    await ref.delete();
    await appendActivityLog(
      actorUid,
      'GALLERY_PHOTO_DELETE',
      String(existing.title || id),
      `Photo ID: ${id}`
    );
    return true;
  }

  if (isDefault || id.startsWith('default-')) {
    await db.collection('gallery_hidden').doc(id).set({
      photoId: id,
      hiddenByUid: actorUid,
      serverUpdatedAt: Timestamp.now(),
    });
    await appendActivityLog(actorUid, 'GALLERY_DEFAULT_HIDE', id);
    return true;
  }

  return false;
}

export async function resetDefaultGalleryRecords(actorUid: string): Promise<void> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const snap = await db.collection('gallery_hidden').limit(200).get();
  if (!snap.empty) {
    const batch = db.batch();
    for (const d of snap.docs) {
      batch.delete(d.ref);
    }
    await batch.commit();
  }
  await appendActivityLog(actorUid, 'GALLERY_RESTORE_DEFAULTS', 'Default Gallery Items');
}

export async function upsertArticleRecord(
  article: Omit<ServerArticle, 'updatedAt'>,
  actorUid: string
): Promise<ServerArticle> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const nowIso = new Date().toISOString();
  await db
    .collection('site_articles')
    .doc(article.slug)
    .set({
      ...article,
      authorUid: actorUid,
      serverUpdatedAt: Timestamp.now(),
    });
  await appendActivityLog(actorUid, 'ARTICLE_UPSERT', article.titleEn, `Slug: ${article.slug}`);
  return { ...article, updatedAt: nowIso };
}

export async function deleteArticleRecord(slug: string, actorUid: string): Promise<boolean> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('site_articles').doc(slug);
  const snap = await ref.get();
  if (!snap.exists) return false;
  await ref.delete();
  await appendActivityLog(actorUid, 'ARTICLE_DELETE', slug);
  return true;
}

export async function upsertFaqRecord(
  faq: Omit<ServerFaq, 'updatedAt'>,
  actorUid: string
): Promise<ServerFaq> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const nowIso = new Date().toISOString();
  await db
    .collection('site_faqs')
    .doc(faq.id)
    .set({
      ...faq,
      authorUid: actorUid,
      serverUpdatedAt: Timestamp.now(),
    });
  await appendActivityLog(actorUid, 'FAQ_UPSERT', faq.questionEn.slice(0, 80));
  return { ...faq, updatedAt: nowIso };
}

export async function deleteFaqRecord(id: string, actorUid: string): Promise<boolean> {
  ensureFirestoreReady();
  const db = getAdminDb();
  const ref = db.collection('site_faqs').doc(id);
  const snap = await ref.get();
  if (!snap.exists) return false;
  await ref.delete();
  await appendActivityLog(actorUid, 'FAQ_DELETE', id);
  return true;
}
