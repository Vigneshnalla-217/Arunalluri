import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CalendarCheck,
  Download,
  FileText,
  Image as ImageIcon,
  Link2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { useFirebaseAuth } from '../context/FirebaseAuthContext';
import { INITIAL_GALLERY_PHOTOS, INSIGHT_ARTICLES } from '../data/advocateData';
import {
  adminCreateGalleryPhoto,
  adminDeleteGalleryPhoto,
  adminEditGalleryPhoto,
  adminRestoreDefaultPhotos,
  fileToCompressedDataUrl,
  subscribePublicGallery,
  uploadGalleryImageAuthenticated,
} from '../services/galleryService';
import { emitPublicContentRefresh } from '../services/publicContentService';
import { GalleryPhoto, GalleryPhotoCategory } from '../types/legal';
import { sanitizeImageUrl, sanitizeInput } from '../utils/sanitize';

type AdminTab = 'overview' | 'gallery' | 'enquiries' | 'content' | 'activity';
type EnquiryStatus = 'new' | 'reviewed' | 'scheduled' | 'closed';

interface AdminEnquiry {
  id: string;
  referenceCode: string;
  name: string;
  phone: string;
  email?: string;
  matterLabel: string;
  modeLabel: string;
  preferredTimeLabel: string;
  description: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

interface AdminArticleItem {
  slug: string;
  categoryEn: string;
  titleEn: string;
  summaryEn: string;
  bodyEn: string;
  publishedLabel: string;
  readTime: string;
  updatedAt: string;
}

interface AdminFaqItem {
  id: string;
  areaTitleEn: string;
  questionEn: string;
  answerEn: string;
  updatedAt: string;
}

interface AdminActivityEntry {
  id: string;
  action: string;
  target: string;
  detail?: string;
  createdAt: string;
}

const DEFAULT_UPDATE_IMAGE_URL = '/assets/chambers/arun-studio.webp';

const GALLERY_CATEGORIES: GalleryPhotoCategory[] = [
  'Chamber',
  'High Court',
  'Consultations',
  'Updates',
];

function escapeCsvCell(value: unknown): string {
  const raw = value == null ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const AdminDashboardPage: React.FC = () => {
  const {
    authReady,
    isAdmin,
    isSigningIn,
    authError,
    signInAdmin,
    signOutAdmin,
    getAdminIdToken,
  } = useFirebaseAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<AdminEnquiry[]>([]);
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [notesDrafts, setNotesDrafts] = useState<Record<string, string>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);

  const [articles, setArticles] = useState<AdminArticleItem[]>([]);
  const [faqs, setFaqs] = useState<AdminFaqItem[]>([]);
  const [activityLogs, setActivityLogs] = useState<AdminActivityEntry[]>([]);

  const [managedPhotos, setManagedPhotos] = useState<GalleryPhoto[]>([]);
  const [hiddenDefaultIds, setHiddenDefaultIds] = useState<string[]>([]);

  // Gallery upload/create state
  const [sourceMode, setSourceMode] = useState<'upload' | 'url'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newCategory, setNewCategory] = useState<GalleryPhotoCategory>('Chamber');
  const [isPublishingPhoto, setIsPublishingPhoto] = useState(false);

  // Gallery edit modal state
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editCategory, setEditCategory] = useState<GalleryPhotoCategory>('Chamber');
  const [isUpdatingPhoto, setIsUpdatingPhoto] = useState(false);

  // Article form state
  const [articleTitle, setArticleTitle] = useState('');
  const [articleCategory, setArticleCategory] = useState('High Court Procedure');
  const [articleSummary, setArticleSummary] = useState('');
  const [articleBody, setArticleBody] = useState('');
  const [isSavingArticle, setIsSavingArticle] = useState(false);

  // FAQ form state
  const [faqArea, setFaqArea] = useState('General Practice');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [isSavingFaq, setIsSavingFaq] = useState(false);

  // Accessible in-app delete confirmation state
  const [pendingDelete, setPendingDelete] = useState<
    | { kind: 'photo'; photo: GalleryPhoto; label: string }
    | { kind: 'enquiry'; id: string; label: string }
    | { kind: 'article'; slug: string; label: string }
    | { kind: 'faq'; id: string; label: string }
    | null
  >(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribePublicGallery((photos, hiddenIds) => {
      setManagedPhotos(photos);
      setHiddenDefaultIds(hiddenIds);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!editingPhoto && !pendingDelete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pendingDelete && !isConfirmingDelete) {
          setPendingDelete(null);
        } else if (editingPhoto) {
          setEditingPhoto(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingPhoto, pendingDelete, isConfirmingDelete]);

  const allPhotos = useMemo(() => {
    const overriddenIds = new Set(managedPhotos.map((p) => p.id));
    const visibleDefaults = INITIAL_GALLERY_PHOTOS.filter(
      (p) => !hiddenDefaultIds.includes(p.id) && !overriddenIds.has(p.id)
    );
    return [...managedPhotos, ...visibleDefaults];
  }, [managedPhotos, hiddenDefaultIds]);

  const loadOverview = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingOverview(true);
    setDashboardError(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Authorization token unavailable.');
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiries?: AdminEnquiry[];
        articles?: AdminArticleItem[];
        faqs?: AdminFaqItem[];
        activityLogs?: AdminActivityEntry[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to load admin dashboard data.');
      }
      const nextEnquiries = Array.isArray(data.enquiries) ? data.enquiries : [];
      setEnquiries(nextEnquiries);
      setNotesDrafts((prev) => {
        const next: Record<string, string> = {};
        nextEnquiries.forEach((enq) => {
          next[enq.id] = prev[enq.id] !== undefined ? prev[enq.id] : enq.adminNotes ?? '';
        });
        return next;
      });
      setArticles(Array.isArray(data.articles) ? data.articles : []);
      setFaqs(Array.isArray(data.faqs) ? data.faqs : []);
      setActivityLogs(Array.isArray(data.activityLogs) ? data.activityLogs : []);
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Unable to fetch admin overview.');
    } finally {
      setLoadingOverview(false);
    }
  }, [getAdminIdToken, isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void loadOverview();
    }
  }, [isAdmin, loadOverview]);

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (enquiryStatusFilter !== 'all' && enq.status !== enquiryStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        enq.referenceCode.toLowerCase().includes(q) ||
        enq.name.toLowerCase().includes(q) ||
        enq.phone.toLowerCase().includes(q) ||
        enq.matterLabel.toLowerCase().includes(q) ||
        enq.description.toLowerCase().includes(q)
      );
    });
  }, [enquiries, enquirySearch, enquiryStatusFilter]);

  const handleExportEnquiriesCsv = () => {
    const headers = [
      'Reference ID',
      'Status',
      'Name',
      'Phone',
      'Email',
      'Practice Area',
      'Consultation Mode',
      'Requested Slot',
      'Summary',
      'Chamber Notes',
      'Created At',
    ];
    const rows = filteredEnquiries.map((enq) =>
      [
        enq.referenceCode,
        enq.status,
        enq.name,
        enq.phone,
        enq.email ?? '',
        enq.matterLabel,
        enq.modeLabel,
        enq.preferredTimeLabel,
        enq.description,
        enq.adminNotes ?? '',
        enq.createdAt,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chambers-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGalleryFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setDashboardError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setDashboardError('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setDashboardError('Image must be under 8 MB.');
      return;
    }
    try {
      const compressed = await fileToCompressedDataUrl(file);
      setSelectedFile(file);
      setPreviewDataUrl(compressed);
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Unable to process image file.');
    }
  };

  const handlePublishPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || isPublishingPhoto) return;
    setDashboardError(null);
    setStatusNotice(null);

    const cleanTitle = sanitizeInput(newTitle, 120);
    const cleanCaption = sanitizeInput(newCaption, 400);
    if (!cleanTitle) {
      setDashboardError('Photo title is required.');
      return;
    }

    const isUpdateEntry = newCategory === 'Updates';
    const hasUploadFile = sourceMode === 'upload' && Boolean(selectedFile);
    const cleanUrl = sourceMode === 'url' ? sanitizeImageUrl(urlInput) : '';
    const hasValidUrl = sourceMode === 'url' && Boolean(cleanUrl) && !cleanUrl.startsWith('data:');

    if (sourceMode === 'upload' && !hasUploadFile && !isUpdateEntry) {
      setDashboardError('Please choose an image file from your device.');
      return;
    }
    if (sourceMode === 'url' && urlInput.trim() && !hasValidUrl) {
      setDashboardError('Please enter a valid http:// or https:// image URL.');
      return;
    }
    if (sourceMode === 'url' && !hasValidUrl && !isUpdateEntry) {
      setDashboardError('Please enter a valid http:// or https:// image URL.');
      return;
    }

    setIsPublishingPhoto(true);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired. Please sign in again.');

      const photoId = `gal_${Date.now()}`;
      let imageUrl = hasValidUrl ? cleanUrl : DEFAULT_UPDATE_IMAGE_URL;
      let storagePath: string | undefined;

      if (sourceMode === 'upload' && selectedFile) {
        const uploaded = await uploadGalleryImageAuthenticated(selectedFile, photoId, token);
        imageUrl = uploaded.imageUrl;
        storagePath = uploaded.storagePath;
      }

      await adminCreateGalleryPhoto(
        {
          id: photoId,
          title: cleanTitle,
          caption: cleanCaption || 'Added to Advocate Arun Alluri Chambers Gallery.',
          category: newCategory,
          imageUrl,
          storagePath,
          alt: `${cleanTitle} — ${newCategory}`,
          createdDate: new Date().toISOString().slice(0, 10),
        },
        token
      );

      setNewTitle('');
      setNewCaption('');
      setUrlInput('');
      setSelectedFile(null);
      setPreviewDataUrl('');
      setStatusNotice(`Published gallery photo "${cleanTitle}".`);
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to publish photo.');
    } finally {
      setIsPublishingPhoto(false);
    }
  };

  const handleSavePhotoEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhoto || isUpdatingPhoto) return;
    setDashboardError(null);
    setStatusNotice(null);

    const cleanTitle = sanitizeInput(editTitle, 120);
    const cleanCaption = sanitizeInput(editCaption, 400);
    if (!cleanTitle) {
      setDashboardError('Photo title cannot be empty.');
      return;
    }

    setIsUpdatingPhoto(true);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      await adminEditGalleryPhoto(
        editingPhoto,
        {
          title: cleanTitle,
          caption: cleanCaption,
          category: editCategory,
          alt: `${cleanTitle} — ${editCategory}`,
        },
        token
      );
      setEditingPhoto(null);
      setStatusNotice(`Updated "${cleanTitle}".`);
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to update photo.');
    } finally {
      setIsUpdatingPhoto(false);
    }
  };

  const handleDeleteGalleryItem = async (photo: GalleryPhoto) => {
    setDashboardError(null);
    setStatusNotice(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      await adminDeleteGalleryPhoto(photo, token);
      setStatusNotice(`Removed "${photo.title}" from gallery.`);
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to delete photo.');
    }
  };

  const handleRestoreDefaults = async () => {
    setDashboardError(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      await adminRestoreDefaultPhotos(hiddenDefaultIds, token);
      setStatusNotice('Default gallery photos restored.');
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to restore defaults.');
    }
  };

  const handleEnquiryStatusChange = async (id: string, status: EnquiryStatus) => {
    setDashboardError(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const p = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(p.error || 'Unable to update enquiry.');
      }
      setStatusNotice(`Enquiry status updated to "${status}".`);
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleSaveEnquiryNotes = async (id: string) => {
    setDashboardError(null);
    setSavingNoteId(id);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ adminNotes: notesDrafts[id] ?? '' }),
      });
      if (!res.ok) {
        const p = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(p.error || 'Unable to save chamber notes.');
      }
      setStatusNotice('Chamber notes saved.');
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingNoteId(null);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    setDashboardError(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const p = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(p.error || 'Unable to delete enquiry.');
      }
      setStatusNotice('Enquiry removed.');
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingArticle) return;
    setDashboardError(null);
    setStatusNotice(null);
    setIsSavingArticle(true);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch('/api/admin/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          titleEn: articleTitle,
          categoryEn: articleCategory,
          summaryEn: articleSummary,
          bodyEn: articleBody,
        }),
      });
      const p = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(p.error || 'Unable to save article.');
      setArticleTitle('');
      setArticleSummary('');
      setArticleBody('');
      setStatusNotice('Legal insight article published.');
      emitPublicContentRefresh();
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to save article.');
    } finally {
      setIsSavingArticle(false);
    }
  };

  const handleDeleteArticle = async (slug: string) => {
    setDashboardError(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch(`/api/admin/articles/${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Unable to remove article.');
      setStatusNotice('Custom article deleted.');
      emitPublicContentRefresh();
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to delete article.');
    }
  };

  const handlePublishFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingFaq) return;
    setDashboardError(null);
    setIsSavingFaq(true);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch('/api/admin/faqs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          areaTitleEn: faqArea,
          questionEn: faqQuestion,
          answerEn: faqAnswer,
        }),
      });
      const p = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(p.error || 'Unable to save FAQ.');
      setFaqQuestion('');
      setFaqAnswer('');
      setStatusNotice('FAQ item saved.');
      emitPublicContentRefresh();
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to save FAQ.');
    } finally {
      setIsSavingFaq(false);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    setDashboardError(null);
    try {
      const token = await getAdminIdToken();
      if (!token) throw new Error('Session expired.');
      const res = await fetch(`/api/admin/faqs/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Unable to remove FAQ.');
      setStatusNotice('FAQ removed.');
      emitPublicContentRefresh();
      void loadOverview();
    } catch (err) {
      setDashboardError(err instanceof Error ? err.message : 'Failed to remove FAQ.');
    }
  };

  const handleConfirmPendingDelete = async () => {
    if (!pendingDelete || isConfirmingDelete) return;
    const target = pendingDelete;
    setIsConfirmingDelete(true);
    try {
      if (target.kind === 'photo') {
        await handleDeleteGalleryItem(target.photo);
      } else if (target.kind === 'enquiry') {
        await handleDeleteEnquiry(target.id);
      } else if (target.kind === 'article') {
        await handleDeleteArticle(target.slug);
      } else {
        await handleDeleteFaq(target.id);
      }
      setPendingDelete(null);
    } finally {
      setIsConfirmingDelete(false);
    }
  };

  if (!authReady) {
    return (
      <div className="py-24 bg-white dark:bg-[#0B1526] text-center">
        <p className="text-sm font-mono-tabular text-[#334155] dark:text-slate-300">
          Verifying administrator session...
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="bg-white dark:bg-[#0B1526] py-16 sm:py-24">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-white dark:bg-[#11213A] border border-[#B5945B]/65 rounded-xl p-5 sm:p-9 space-y-6 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-md bg-[#0F1E36] border border-[#B5945B]/65 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-[#B5945B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5E2E] dark:text-[#B5945B]">
                  Restricted Chamber Access
                </p>
                <h1 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white mt-0.5">
                  Chambers Admin Portal
                </h1>
              </div>
            </div>

            <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              Sign in with an authorized Google account to manage gallery photographs, consultation enquiries, articles, and chamber FAQs.
            </p>

            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded-md bg-[#FDF6F7] dark:bg-[#2A1219] border border-[#6B1D1D]/50 dark:border-[#B5945B]/35 text-xs text-[#6B1D1D] dark:text-rose-200 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#6B1D1D] dark:text-[#B5945B]" />
                  <span>{authError}</span>
                </div>
                {(authError.toLowerCase().includes('popup') ||
                  authError.toLowerCase().includes('new tab') ||
                  authError.toLowerCase().includes('cookie')) && (
                  <a
                    href="/admin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-semibold underline text-[#6B1D1D] dark:text-rose-200"
                  >
                    Open Chambers Admin Portal in New Tab →
                  </a>
                )}
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={() => void signInAdmin()}
                disabled={isSigningIn}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#1C3557] dark:hover:bg-[#C9A86A] transition-colors cursor-pointer disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const newEnquiryCount = enquiries.filter((e) => e.status === 'new').length;
  const scheduledEnquiryCount = enquiries.filter((e) => e.status === 'scheduled').length;
  const pendingEnquiryCount = enquiries.filter(
    (e) => e.status === 'new' || e.status === 'reviewed'
  ).length;

  return (
    <div className="bg-white dark:bg-[#0B1526] py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Admin Header */}
        <div className="bg-[#0F1E36] text-white border border-[#B5945B]/55 rounded-xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#11213A] border border-[#B5945B]/60 text-[11px] font-mono-tabular text-[#B5945B]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Authorized Chamber Session</span>
            </span>
            <h1 className="font-serif-display text-2xl sm:text-3xl font-semibold text-white">
              Chambers Administration Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <AppLink
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#243A57] text-xs font-semibold text-slate-200 hover:bg-[#1C3557] cursor-pointer"
            >
              <span>Return to Website</span>
            </AppLink>
            <button
              type="button"
              onClick={() => void loadOverview()}
              disabled={loadingOverview}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#243A57] text-xs font-semibold text-white hover:bg-[#1C3557] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingOverview ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#6B1D1D] hover:bg-[#822525] text-xs font-semibold text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Admin Dashboard Sections"
          className="flex flex-wrap gap-2 border-b border-[#E6E1D6] dark:border-[#243A57] pb-3"
        >
          {(
            [
              { id: 'overview', label: 'Overview', icon: Users },
              { id: 'gallery', label: `Gallery (${allPhotos.length})`, icon: ImageIcon },
              { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: CalendarCheck },
              { id: 'content', label: 'Articles & FAQs', icon: FileText },
              { id: 'activity', label: 'Activity Log', icon: Activity },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] border-[#0F1E36] dark:border-[#B5945B]'
                    : 'bg-white dark:bg-[#11213A] text-[#334155] dark:text-slate-200 border-[#E6E1D6] dark:border-[#243A57] hover:border-[#B5945B]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {dashboardError && (
          <div
            role="alert"
            className="p-3.5 rounded-md bg-[#FDF6F7] dark:bg-[#2A1219] border border-[#6B1D1D]/40 dark:border-[#B5945B]/35 text-xs text-[#6B1D1D] dark:text-rose-200 flex items-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{dashboardError}</span>
          </div>
        )}

        {statusNotice && (
          <div
            role="status"
            className="p-3.5 rounded-md bg-white dark:bg-[#11213A] border border-[#B5945B] text-xs font-medium text-[#0F1E36] dark:text-[#B5945B]"
          >
            {statusNotice}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5">
                <p className="text-xs text-[#334155] dark:text-slate-400">Gallery Photos Live</p>
                <p className="font-serif-display text-3xl font-semibold text-[#0F1E36] dark:text-white mt-1">
                  {allPhotos.length}
                </p>
              </div>
              <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5">
                <p className="text-xs text-[#334155] dark:text-slate-400">
                  Total Enquiries (New: {newEnquiryCount})
                </p>
                <p className="font-serif-display text-3xl font-semibold text-[#0F1E36] dark:text-white mt-1">
                  {enquiries.length}
                </p>
              </div>
              <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5">
                <p className="text-xs text-[#334155] dark:text-slate-400">
                  Pending Review / Scheduled
                </p>
                <p className="font-serif-display text-3xl font-semibold text-[#7A5E2E] dark:text-[#B5945B] mt-1">
                  {pendingEnquiryCount}{' '}
                  <span className="text-lg font-mono-tabular text-[#334155] dark:text-slate-400">
                    / {scheduledEnquiryCount}
                  </span>
                </p>
              </div>
              <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5">
                <p className="text-xs text-[#334155] dark:text-slate-400">
                  Articles & FAQs (Built-in + Custom)
                </p>
                <p className="font-serif-display text-3xl font-semibold text-[#0F1E36] dark:text-white mt-1">
                  {INSIGHT_ARTICLES.length + articles.length} / {faqs.length}
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5 space-y-2">
              <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                Chamber Management Scope
              </h2>
              <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                From this dashboard you can upload or edit gallery photographs, review and annotate consultation enquiries, export enquiry records as CSV, and publish procedural articles or FAQs.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: GALLERY MANAGER */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => void handlePublishPhoto(e)}
              className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                  Upload / Add Gallery Photograph
                </h2>
                {hiddenDefaultIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => void handleRestoreDefaults()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#334155] dark:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Default Photos</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSourceMode('upload')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold border cursor-pointer ${
                    sourceMode === 'upload'
                      ? 'bg-[#0F1E36] text-white border-[#0F1E36] dark:bg-[#B5945B] dark:text-[#0F1E36]'
                      : 'bg-[#F9F7F2] dark:bg-[#0B1526] text-[#334155] dark:text-slate-300 border-[#E6E1D6] dark:border-[#243A57]'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image File</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSourceMode('url')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold border cursor-pointer ${
                    sourceMode === 'url'
                      ? 'bg-[#0F1E36] text-white border-[#0F1E36] dark:bg-[#B5945B] dark:text-[#0F1E36]'
                      : 'bg-[#F9F7F2] dark:bg-[#0B1526] text-[#334155] dark:text-slate-300 border-[#E6E1D6] dark:border-[#243A57]'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Image URL</span>
                </button>
              </div>

              {newCategory === 'Updates' && !selectedFile && !urlInput.trim() && (
                <p className="text-xs text-[#7A5E2E] dark:text-[#B5945B]">
                  Update posts without a custom image will display the default Chambers visual.
                </p>
              )}

              {sourceMode === 'upload' ? (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleGalleryFileSelect(e)}
                    className="block w-full text-xs text-[#334155] dark:text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#0F1E36] file:text-white dark:file:bg-[#B5945B] dark:file:text-[#0F1E36] cursor-pointer"
                  />
                  {previewDataUrl && (
                    <img
                      src={previewDataUrl}
                      alt="Upload preview"
                      className="mt-3 h-36 rounded-md border border-[#E6E1D6] object-cover"
                    />
                  )}
                </div>
              ) : (
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/chamber-photo.webp"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Photo Title *"
                  className="px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as GalleryPhotoCategory)}
                  className="px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                >
                  {GALLERY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={2}
                maxLength={400}
                value={newCaption}
                onChange={(e) => setNewCaption(e.target.value)}
                placeholder="Photo Description / Caption"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              />

              <button
                type="submit"
                disabled={isPublishingPhoto}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#1C3557] dark:hover:bg-[#C9A86A] cursor-pointer disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>{isPublishingPhoto ? 'Publishing...' : 'Publish Photo'}</span>
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {allPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#0F1E36] overflow-hidden">
                    <img
                      src={photo.imageUrl}
                      alt={photo.alt || photo.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-mono-tabular text-[#7A5E2E] dark:text-[#B5945B]">
                        {photo.category} · {photo.createdAt}
                      </p>
                      <h3 className="font-serif-display text-base font-semibold text-[#0F1E36] dark:text-white mt-0.5">
                        {photo.title}
                      </h3>
                      <p className="text-xs text-[#334155] dark:text-slate-300 mt-1 line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-[#E6E1D6] dark:border-[#243A57]">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPhoto(photo);
                          setEditTitle(photo.title);
                          setEditCaption(photo.caption);
                          setEditCategory(photo.category);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'photo',
                            photo,
                            label: `gallery photograph "${photo.title}"`,
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#6B1D1D]/40 dark:border-rose-400/40 text-xs font-semibold text-[#6B1D1D] dark:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ENQUIRIES (with Search, Status Filter, Notes, CSV Export) */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex-1 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#334155] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={enquirySearch}
                    onChange={(e) => setEnquirySearch(e.target.value)}
                    placeholder="Search by reference ID, name, phone, or matter..."
                    aria-label="Search enquiries"
                    className="w-full pl-9 pr-3 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-xs sm:text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                  />
                </div>

                <select
                  value={enquiryStatusFilter}
                  onChange={(e) => setEnquiryStatusFilter(e.target.value as 'all' | EnquiryStatus)}
                  aria-label="Filter enquiries by status"
                  className="px-3 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-xs sm:text-sm font-medium text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleExportEnquiriesCsv}
                disabled={filteredEnquiries.length === 0}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-semibold cursor-pointer disabled:opacity-40 shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export CSV ({filteredEnquiries.length})</span>
              </button>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-10 text-center text-sm text-[#334155] dark:text-slate-300">
                No matching consultation enquiries found.
              </div>
            ) : (
              filteredEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1D6] dark:border-[#243A57] pb-3">
                    <div>
                      <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                        {enq.referenceCode} · {new Date(enq.createdAt).toLocaleString()}
                      </p>
                      <h3 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white">
                        {enq.name} · <span className="font-mono-tabular text-sm">{enq.phone}</span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          void handleEnquiryStatusChange(enq.id, e.target.value as EnquiryStatus)
                        }
                        aria-label={`Status for ${enq.referenceCode}`}
                        className="px-3 py-1.5 rounded border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-xs font-semibold text-[#0F1E36] dark:text-white"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="scheduled">Scheduled</option>
                        <option value="closed">Closed</option>
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingDelete({
                            kind: 'enquiry',
                            id: enq.id,
                            label: `enquiry ${enq.referenceCode} (${enq.name})`,
                          })
                        }
                        className="p-2 rounded border border-[#6B1D1D]/40 dark:border-rose-400/40 text-[#6B1D1D] dark:text-rose-300 cursor-pointer"
                        aria-label={`Delete enquiry ${enq.referenceCode}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#334155] dark:text-slate-300">
                    {enq.matterLabel} · {enq.modeLabel} · {enq.preferredTimeLabel}
                    {enq.email ? ` · ${enq.email}` : ''}
                  </p>
                  <p className="text-sm text-[#0F1E36] dark:text-slate-100 leading-relaxed">
                    {enq.description}
                  </p>

                  {/* Chamber Internal Notes */}
                  <div className="pt-3 border-t border-[#E6E1D6] dark:border-[#243A57] flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
                    <div className="flex-1">
                      <label
                        htmlFor={`notes-${enq.id}`}
                        className="block text-[11px] font-semibold text-[#334155] dark:text-slate-400 mb-1"
                      >
                        Chamber Notes
                      </label>
                      <textarea
                        id={`notes-${enq.id}`}
                        rows={2}
                        maxLength={1000}
                        value={notesDrafts[enq.id] ?? ''}
                        onChange={(e) =>
                          setNotesDrafts((prev) => ({ ...prev, [enq.id]: e.target.value }))
                        }
                        placeholder="Add internal review or follow-up notes..."
                        className="w-full px-3 py-2 rounded border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-xs text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleSaveEnquiryNotes(enq.id)}
                      disabled={savingNoteId === enq.id}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded border border-[#E6E1D6] dark:border-[#B5945B]/60 bg-white dark:bg-[#0B1526] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:border-[#B5945B] cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      <Save className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{savingNoteId === enq.id ? 'Saving...' : 'Save Notes'}</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: ARTICLES & FAQS */}
        {activeTab === 'content' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <form
                onSubmit={(e) => void handlePublishArticle(e)}
                className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-6 space-y-4"
              >
                <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                  Publish Legal Insight Article
                </h2>
                <input
                  type="text"
                  required
                  maxLength={180}
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                  placeholder="Article Title *"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <input
                  type="text"
                  maxLength={80}
                  value={articleCategory}
                  onChange={(e) => setArticleCategory(e.target.value)}
                  placeholder="Category"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <textarea
                  rows={2}
                  required
                  maxLength={600}
                  value={articleSummary}
                  onChange={(e) => setArticleSummary(e.target.value)}
                  placeholder="Plain-language summary *"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <textarea
                  rows={4}
                  required
                  maxLength={8000}
                  value={articleBody}
                  onChange={(e) => setArticleBody(e.target.value)}
                  placeholder="Full informational note *"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSavingArticle}
                  className="px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-semibold cursor-pointer"
                >
                  {isSavingArticle ? 'Publishing...' : 'Publish Article'}
                </button>
              </form>

              {articles.map((art) => (
                <div
                  key={art.slug}
                  className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-mono-tabular text-[#7A5E2E] dark:text-[#B5945B]">
                      {art.categoryEn} · {art.publishedLabel}
                    </p>
                    <p className="font-semibold text-sm text-[#0F1E36] dark:text-white">
                      {art.titleEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPendingDelete({
                        kind: 'article',
                        slug: art.slug,
                        label: `article "${art.titleEn}"`,
                      })
                    }
                    className="p-1.5 rounded border border-[#6B1D1D]/40 dark:border-rose-400/40 text-[#6B1D1D] dark:text-rose-300 cursor-pointer"
                    aria-label={`Delete article ${art.titleEn}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <form
                onSubmit={(e) => void handlePublishFaq(e)}
                className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-6 space-y-4"
              >
                <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                  Add Chamber FAQ
                </h2>
                <input
                  type="text"
                  maxLength={120}
                  value={faqArea}
                  onChange={(e) => setFaqArea(e.target.value)}
                  placeholder="Practice Area"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  maxLength={300}
                  value={faqQuestion}
                  onChange={(e) => setFaqQuestion(e.target.value)}
                  placeholder="Question *"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <textarea
                  rows={4}
                  required
                  maxLength={1500}
                  value={faqAnswer}
                  onChange={(e) => setFaqAnswer(e.target.value)}
                  placeholder="Plain-language procedural answer *"
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSavingFaq}
                  className="px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-semibold cursor-pointer"
                >
                  {isSavingFaq ? 'Saving...' : 'Save FAQ'}
                </button>
              </form>

              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-mono-tabular text-[#7A5E2E] dark:text-[#B5945B]">
                      {faq.areaTitleEn}
                    </p>
                    <p className="font-semibold text-sm text-[#0F1E36] dark:text-white">
                      {faq.questionEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPendingDelete({
                        kind: 'faq',
                        id: faq.id,
                        label: `FAQ "${faq.questionEn}"`,
                      })
                    }
                    className="p-1.5 rounded border border-[#6B1D1D]/40 dark:border-rose-400/40 text-[#6B1D1D] dark:text-rose-300 cursor-pointer"
                    aria-label={`Delete FAQ ${faq.questionEn}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ACTIVITY LOG */}
        {activeTab === 'activity' && (
          <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg divide-y divide-[#E6E1D6] dark:divide-[#243A57]">
            {activityLogs.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#334155] dark:text-slate-300">
                No administrative actions logged yet.
              </p>
            ) : (
              activityLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-mono-tabular font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                      {log.action}
                    </span>{' '}
                    <span className="font-medium text-[#0F1E36] dark:text-white">
                      — {log.target}
                    </span>
                    {log.detail && (
                      <p className="text-[#334155] dark:text-slate-400 mt-0.5">{log.detail}</p>
                    )}
                  </div>
                  <div className="font-mono-tabular text-[#334155] dark:text-slate-400 shrink-0 text-right">
                    <p>{new Date(log.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Edit Gallery Photo Modal */}
      {editingPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0B1526]/85 flex items-center justify-center p-3 sm:p-4 pb-20 md:pb-4 overflow-y-auto"
        >
          <div className="w-full max-w-md max-h-[88dvh] overflow-y-auto bg-white dark:bg-[#11213A] border border-[#B5945B] rounded-xl">
            <div className="px-4 sm:px-6 py-4 bg-[#0F1E36] text-white border-b border-[#B5945B]/40 flex items-center justify-between gap-2">
              <h3 className="font-serif-display text-lg font-semibold">
                Edit Photo Title & Description
              </h3>
              <button
                type="button"
                onClick={() => setEditingPhoto(null)}
                className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-1 text-slate-300 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => void handleSavePhotoEdit(e)} className="p-4 sm:p-6 space-y-4">
              <input
                type="text"
                required
                maxLength={120}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Photo Title"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              />
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value as GalleryPhotoCategory)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                maxLength={400}
                value={editCaption}
                onChange={(e) => setEditCaption(e.target.value)}
                placeholder="Photo Description"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              />
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPhoto(null)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#334155] dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingPhoto}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-semibold cursor-pointer"
                >
                  {isUpdatingPhoto ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {pendingDelete && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="admin-confirm-delete-title"
          aria-describedby="admin-confirm-delete-desc"
          className="fixed inset-0 z-[60] bg-[#0B1526]/85 flex items-center justify-center p-4"
          onClick={() => {
            if (!isConfirmingDelete) setPendingDelete(null);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F9F7F2] dark:bg-[#11213A] border border-[#B5945B] rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 bg-[#0F1E36] text-white border-b border-[#B5945B]/40 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                <h3 id="admin-confirm-delete-title" className="font-serif-display text-lg font-semibold">
                  Confirm Deletion
                </h3>
              </div>
              <button
                type="button"
                disabled={isConfirmingDelete}
                onClick={() => setPendingDelete(null)}
                aria-label="Close delete confirmation"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded text-slate-300 hover:text-white cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p
                id="admin-confirm-delete-desc"
                className="text-sm text-[#0F1E36] dark:text-slate-200 leading-relaxed"
              >
                Are you sure you want to permanently remove {pendingDelete.label}? This action cannot be undone.
              </p>
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2 border-t border-[#E6E1D6] dark:border-[#243A57]">
                <button
                  type="button"
                  disabled={isConfirmingDelete}
                  onClick={() => setPendingDelete(null)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-white dark:bg-[#0B1526] text-xs font-semibold text-[#0F1E36] dark:text-slate-200 hover:border-[#B5945B] cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isConfirmingDelete}
                  onClick={() => void handleConfirmPendingDelete()}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#6B1D1D] hover:bg-[#822525] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isConfirmingDelete ? 'Removing...' : 'Confirm Delete'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
