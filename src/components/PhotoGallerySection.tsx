import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Link2,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AppLink } from './AppLink';
import { useApp } from '../context/AppContext';
import { useFirebaseAuth } from '../context/FirebaseAuthContext';
import { INITIAL_GALLERY_PHOTOS } from '../data/advocateData';
import {
  adminCreateGalleryPhoto,
  adminDeleteGalleryPhoto,
  adminEditGalleryPhoto,
  adminRestoreDefaultPhotos,
  fileToCompressedDataUrl,
  subscribePublicGallery,
  uploadGalleryImageAuthenticated,
} from '../services/galleryService';
import { GalleryPhoto, GalleryPhotoCategory } from '../types/legal';
import { sanitizeImageUrl, sanitizeInput } from '../utils/sanitize';

const DEFAULT_UPDATE_IMAGE_URL = '/assets/chambers/arun-studio.webp';

const CATEGORIES: Array<'All' | GalleryPhotoCategory> = [
  'All',
  'Chamber',
  'High Court',
  'Consultations',
  'Updates',
];

const CATEGORY_LABELS: Record<'All' | GalleryPhotoCategory, { en: string; te: string }> = {
  All: { en: 'All Photos & Updates', te: 'అన్ని ఫోటోలు & నవీకరణలు' },
  Chamber: { en: 'Chamber', te: 'ఛాంబర్' },
  'High Court': { en: 'High Court', te: 'హైకోర్టు' },
  Consultations: { en: 'Consultations', te: 'సంప్రదింపులు' },
  Updates: { en: 'Updates', te: 'నవీకరణలు' },
};

interface PhotoGallerySectionProps {
  maxItems?: number;
}

export const PhotoGallerySection: React.FC<PhotoGallerySectionProps> = ({ maxItems }) => {
  const { lang } = useApp();
  const { isAdmin, getAdminIdToken } = useFirebaseAuth();

  const [managedPhotos, setManagedPhotos] = useState<GalleryPhoto[]>([]);
  const [hiddenDefaultIds, setHiddenDefaultIds] = useState<string[]>([]);

  const [activeCategory, setActiveCategory] = useState<'All' | GalleryPhotoCategory>('All');
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Post / Upload Photo form state (authorized admins only)
  const [sourceMode, setSourceMode] = useState<'upload' | 'url'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [captionInput, setCaptionInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<GalleryPhotoCategory>('Chamber');
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [actionBanner, setActionBanner] = useState<string | null>(null);

  // Edit Photo form state (authorized admins only)
  const [editTitle, setEditTitle] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editCategory, setEditCategory] = useState<GalleryPhotoCategory>('Chamber');
  const [editError, setEditError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Confirm Delete state (authorized admins only)
  const [pendingDeletePhoto, setPendingDeletePhoto] = useState<GalleryPhoto | null>(null);
  const [isDeletingPhoto, setIsDeletingPhoto] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribePublicGallery((photos, hiddenIds) => {
      setManagedPhotos(photos);
      setHiddenDefaultIds(hiddenIds);
    });
    return () => unsubscribe();
  }, []);

  const allPhotos = useMemo(() => {
    const overriddenIds = new Set(managedPhotos.map((p) => p.id));
    const visibleDefaults = INITIAL_GALLERY_PHOTOS.filter(
      (p) => !hiddenDefaultIds.includes(p.id) && !overriddenIds.has(p.id)
    );
    return [...managedPhotos, ...visibleDefaults];
  }, [managedPhotos, hiddenDefaultIds]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return allPhotos;
    return allPhotos.filter((p) => p.category === activeCategory);
  }, [allPhotos, activeCategory]);

  const displayedPhotos = useMemo(() => {
    if (!maxItems || maxItems <= 0) return filteredPhotos;
    return filteredPhotos.slice(0, maxItems);
  }, [filteredPhotos, maxItems]);

  const hasHiddenDefaults = hiddenDefaultIds.length > 0;

  useEffect(() => {
    if (lightboxIndex === null && !showPostModal && !editingPhoto && !pendingDeletePhoto) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pendingDeletePhoto) {
          if (!isDeletingPhoto) setPendingDeletePhoto(null);
        } else if (editingPhoto) {
          setEditingPhoto(null);
        } else if (showPostModal) {
          setShowPostModal(false);
        } else {
          setLightboxIndex(null);
        }
      } else if (lightboxIndex !== null && !pendingDeletePhoto && e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % Math.max(displayedPhotos.length, 1)
        );
      } else if (lightboxIndex !== null && !pendingDeletePhoto && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + Math.max(displayedPhotos.length, 1)) %
              Math.max(displayedPhotos.length, 1)
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, displayedPhotos.length, showPostModal, editingPhoto, pendingDeletePhoto, isDeletingPhoto]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFormError(
        lang === 'te'
          ? 'దయచేసి చెల్లుబాటు అయ్యే చిత్రం ఫైల్‌ను (JPG, PNG, WebP) ఎంచుకోండి.'
          : 'Please choose a valid image file (JPG, PNG, or WebP).'
      );
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setFormError(
        lang === 'te'
          ? 'ఫైల్ పరిమాణం 8MB కంటే తక్కువగా ఉండాలి.'
          : 'Please select an image smaller than 8 MB.'
      );
      return;
    }

    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      const safe = sanitizeImageUrl(dataUrl);
      if (!safe) {
        setFormError(
          lang === 'te' ? 'చిత్రాన్ని చదవడం సాధ్యం కాలేదు.' : 'Could not process the selected image.'
        );
        return;
      }
      setSelectedFile(file);
      setPreviewDataUrl(safe);
      setUploadedFileName(file.name);
    } catch {
      setFormError(
        lang === 'te' ? 'చిత్రాన్ని చదవడంలో లోపం జరిగింది.' : 'Failed to load image file.'
      );
    }
  };

  const resetPostModal = () => {
    setTitleInput('');
    setCaptionInput('');
    setCategoryInput('Chamber');
    setUrlInput('');
    setSelectedFile(null);
    setPreviewDataUrl('');
    setUploadedFileName('');
    setFormError(null);
    setIsSaving(false);
    setShowPostModal(false);
  };

  const handlePostPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || isSaving) return;
    setFormError(null);
    setActionBanner(null);

    const cleanTitle = sanitizeInput(titleInput, 120);
    const cleanCaption = sanitizeInput(captionInput, 400);

    if (!cleanTitle) {
      setFormError(
        lang === 'te' ? 'దయచేసి ఫోటో శీర్షికను నమోదు చేయండి.' : 'Please enter a photo title.'
      );
      return;
    }

    const isUpdateEntry = categoryInput === 'Updates';
    const hasUploadFile = sourceMode === 'upload' && Boolean(selectedFile);
    const cleanUrlInput = sourceMode === 'url' ? sanitizeImageUrl(urlInput) : '';
    const hasValidExternalUrl =
      sourceMode === 'url' && Boolean(cleanUrlInput) && !cleanUrlInput.startsWith('data:');

    if (sourceMode === 'upload' && !hasUploadFile && !isUpdateEntry) {
      setFormError(
        lang === 'te'
          ? 'దయచేసి మీ పరికరం నుండి ఫోటోను ఎంచుకోండి.'
          : 'Please select an image file from your device.'
      );
      return;
    }

    if (sourceMode === 'url' && urlInput.trim() && !hasValidExternalUrl) {
      setFormError(
        lang === 'te'
          ? 'దయచేసి చెల్లుబాటు అయ్యే http/https ఫోటో URL ఇవ్వండి.'
          : 'Please enter a valid http:// or https:// image URL.'
      );
      return;
    }

    if (sourceMode === 'url' && !hasValidExternalUrl && !isUpdateEntry) {
      setFormError(
        lang === 'te'
          ? 'దయచేసి చెల్లుబాటు అయ్యే http/https ఫోటో URL ఇవ్వండి.'
          : 'Please enter a valid http:// or https:// image URL.'
      );
      return;
    }

    setIsSaving(true);
    try {
      const token = await getAdminIdToken();
      if (!token) {
        throw new Error('Administrator authorization session expired. Please sign in again.');
      }

      const photoId = `gal_${Date.now()}`;
      let finalImageUrl = hasValidExternalUrl ? cleanUrlInput : DEFAULT_UPDATE_IMAGE_URL;
      let storagePath: string | undefined;

      if (sourceMode === 'upload' && selectedFile) {
        const uploaded = await uploadGalleryImageAuthenticated(selectedFile, photoId, token);
        finalImageUrl = uploaded.imageUrl;
        storagePath = uploaded.storagePath;
      }

      const today = new Date().toISOString().slice(0, 10);
      await adminCreateGalleryPhoto(
        {
          id: photoId,
          title: cleanTitle,
          caption:
            cleanCaption ||
            (lang === 'te'
              ? 'అరుణ్ అల్లూరి న్యాయవాద ఛాంబర్ గ్యాలరీకి జోడించబడింది.'
              : 'Added to Advocate Arun Alluri Chambers Gallery.'),
          category: categoryInput,
          imageUrl: finalImageUrl,
          storagePath,
          alt: `${cleanTitle} — ${categoryInput}`,
          createdDate: today,
        },
        token
      );

      setActiveCategory('All');
      setActionBanner(
        lang === 'te' ? 'కొత్త ఫోటో గ్యాలరీలో ప్రచురించబడింది.' : 'Photo published to gallery.'
      );
      resetPostModal();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to publish gallery photo.');
      setIsSaving(false);
    }
  };

  const openEditModal = (photo: GalleryPhoto) => {
    if (!isAdmin) return;
    setEditingPhoto(photo);
    setEditTitle(photo.title);
    setEditCaption(photo.caption);
    setEditCategory(photo.category);
    setEditError(null);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !editingPhoto || isUpdating) return;
    setEditError(null);
    setActionBanner(null);

    const cleanTitle = sanitizeInput(editTitle, 120);
    const cleanCaption = sanitizeInput(editCaption, 400);
    if (!cleanTitle) {
      setEditError(lang === 'te' ? 'ఫోటో శీర్షిక ఖాళీగా ఉండకూడదు.' : 'Photo title is required.');
      return;
    }

    setIsUpdating(true);
    try {
      const token = await getAdminIdToken();
      if (!token) {
        throw new Error('Administrator authorization session expired. Please sign in again.');
      }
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
      setActionBanner(
        lang === 'te'
          ? 'ఫోటో శీర్షిక మరియు వివరణ నవీకరించబడ్డాయి.'
          : 'Photo title and description updated.'
      );
      setEditingPhoto(null);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Failed to update photo details.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeletePhoto = async (photo: GalleryPhoto) => {
    if (!isAdmin || isDeletingPhoto) return;
    setActionBanner(null);
    setIsDeletingPhoto(true);
    try {
      const token = await getAdminIdToken();
      if (!token) {
        throw new Error('Administrator authorization session expired.');
      }
      await adminDeleteGalleryPhoto(photo, token);
      setPendingDeletePhoto(null);
      setLightboxIndex(null);
      setActionBanner(lang === 'te' ? 'ఫోటో గ్యాలరీ నుండి తొలగించబడింది.' : 'Photo removed from gallery.');
    } catch (err) {
      setActionBanner(err instanceof Error ? err.message : 'Failed to remove photo.');
    } finally {
      setIsDeletingPhoto(false);
    }
  };

  const handleRestoreDefaults = async () => {
    if (!isAdmin) return;
    setActionBanner(null);
    try {
      const token = await getAdminIdToken();
      if (!token) {
        throw new Error('Administrator authorization session expired.');
      }
      await adminRestoreDefaultPhotos(hiddenDefaultIds, token);
      setBrokenIds({});
      setActionBanner(
        lang === 'te' ? 'డిఫాల్ట్ ఫోటోలు పునరుద్ధరించబడ్డాయి.' : 'Default gallery items restored.'
      );
    } catch (err) {
      setActionBanner(err instanceof Error ? err.message : 'Unable to restore default photos.');
    }
  };

  const previewUrl =
    sourceMode === 'upload'
      ? previewDataUrl || (categoryInput === 'Updates' ? DEFAULT_UPDATE_IMAGE_URL : '')
      : sanitizeImageUrl(urlInput) || (categoryInput === 'Updates' ? DEFAULT_UPDATE_IMAGE_URL : '');
  const currentLightboxPhoto =
    lightboxIndex !== null && displayedPhotos[lightboxIndex]
      ? displayedPhotos[lightboxIndex]
      : null;

  return (
    <section
      id="photo-gallery"
      aria-labelledby="photo-gallery-heading"
      className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-white dark:bg-[#11213A] border-y border-[#E6E1D6] dark:border-[#243A57]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B5945B]/40 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono-tabular font-semibold text-[#7A5E2E] dark:text-[#B5945B] uppercase tracking-[0.14em]">
              {lang === 'te' ? 'ఛాంబర్ & హైకోర్టు ఆర్కైవ్' : 'Chambers & Court Archive'}
            </p>
            <h2
              id="photo-gallery-heading"
              className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white"
            >
              {lang === 'te'
                ? 'ఛాంబర్ నవీకరణలు & ఫోటో గ్యాలరీ'
                : 'Chamber Updates & Photo Gallery'}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              {lang === 'te'
                ? 'తెలంగాణ హైకోర్టు ప్రాంగణం, సరూర్‌నగర్ ఛాంబర్ మరియు అధికారిక ఛాంబర్ నవీకరణలకు సంబంధించిన చిత్రాలు.'
                : 'Visual archive of High Court chambers, Saroor Nagar office, and official chamber updates.'}
            </p>
          </div>

          {/* Admin-only Gallery Management Controls */}
          {isAdmin && (
            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F9F7F2] dark:bg-[#0B1526] border border-[#B5945B]/50 text-xs font-mono-tabular text-[#0F1E36] dark:text-[#B5945B] max-w-full min-w-0">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{lang === 'te' ? 'అడ్మిన్ మోడ్' : 'Admin Mode'}</span>
              </span>

              <AppLink
                to="/admin"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#0F1E36] dark:text-white hover:border-[#B5945B] transition-colors cursor-pointer"
              >
                <span>{lang === 'te' ? 'అడ్మిన్ డ్యాష్‌బోర్డ్' : 'Admin Dashboard'}</span>
              </AppLink>

              {hasHiddenDefaults && (
                <button
                  type="button"
                  onClick={() => void handleRestoreDefaults()}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#334155] dark:text-slate-200 hover:border-[#B5945B] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'డిఫాల్ట్ పునరుద్ధరించండి' : 'Restore Defaults'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#1C3557] dark:hover:bg-[#C9A86A] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'te' ? 'ఫోటో / నవీకరణ పోస్ట్ చేయండి' : 'Post Photo / Update'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Admin Action Feedback */}
        {isAdmin && actionBanner && (
          <div
            role="status"
            className="p-3.5 rounded-md bg-[#F9F7F2] dark:bg-[#0B1526] border border-[#B5945B]/60 text-xs font-medium text-[#0F1E36] dark:text-[#B5945B]"
          >
            {actionBanner}
          </div>
        )}

        {/* Interactive Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter gallery by category"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] sm:min-h-0 px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] border-[#0F1E36] dark:border-[#B5945B]'
                    : 'bg-[#F9F7F2] dark:bg-[#0B1526] text-[#334155] dark:text-slate-300 border-[#E6E1D6] dark:border-[#243A57] hover:border-[#B5945B]'
                }`}
              >
                {lang === 'te' ? CATEGORY_LABELS[cat].te : CATEGORY_LABELS[cat].en}
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        {displayedPhotos.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] p-10 text-center space-y-3">
            <Camera className="w-8 h-8 mx-auto text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
            <p className="text-sm font-medium text-[#0F1E36] dark:text-white">
              {lang === 'te'
                ? 'ఈ విభాగంలో ప్రస్తుతం ఫోటోలు లేవు.'
                : 'No photographs or updates found in this category.'}
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'మొదటి ఫోటో పోస్ట్ చేయండి' : 'Post Photo / Update'}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedPhotos.map((photo, index) => {
                const isBroken = Boolean(brokenIds[photo.id]);
              return (
                <article
                  key={photo.id}
                  className="group relative bg-[#F9F7F2] dark:bg-[#0B1526] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg overflow-hidden flex flex-col hover:border-[#B5945B] transition-colors"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setLightboxIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(index);
                      }
                    }}
                    aria-label={`Open ${photo.title} in full view`}
                    className="relative aspect-[4/3] overflow-hidden bg-[#11213A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
                  >
                    {isBroken ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-300 space-y-2">
                        <ImageOff className="w-7 h-7 text-[#B5945B]" aria-hidden="true" />
                        <p className="font-serif-display text-sm text-white">{photo.title}</p>
                        <p className="text-xs text-slate-400">
                          {lang === 'te' ? 'చిత్రం లోడ్ కాలేదు' : 'Image preview unavailable'}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={photo.imageUrl}
                        alt={photo.alt || photo.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    )}

                    {/* Category & Date Caption Strip */}
                    <div className="bg-[#0F1E36] px-3 py-2 border-t border-[#B5945B]/30">
                      <p className="text-[11px] font-mono-tabular text-[#B5945B]">
                        {photo.category} · {photo.createdAt}
                      </p>
                    </div>
                  </div>

                  {/* Admin-only Edit & Delete Buttons */}
                  {isAdmin && (
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditModal(photo);
                        }}
                        title={lang === 'te' ? 'శీర్షిక & వివరణ సవరించండి' : 'Edit title & description'}
                        aria-label={`Edit ${photo.title}`}
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-md bg-[#0F1E36]/85 hover:bg-[#1C3557] text-[#B5945B] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPendingDeletePhoto(photo);
                        }}
                        title={lang === 'te' ? 'ఫోటో తొలగించండి' : 'Remove photo'}
                        aria-label={`Remove ${photo.title}`}
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-md bg-[#0F1E36]/85 hover:bg-[#6B1D1D] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Caption Block */}
                  <div className="p-4 sm:p-5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h3 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white leading-snug">
                        {photo.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className="pt-2 min-h-[40px] sm:min-h-0 flex items-center text-left text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B] hover:underline cursor-pointer"
                    >
                      {lang === 'te' ? 'పూర్తిగా చూడండి →' : 'View full image →'}
                    </button>
                  </div>
                </article>
                );
              })}
            </div>
            {maxItems && (
              <div className="flex justify-center pt-2">
                <AppLink
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#0F1E36] dark:border-[#B5945B] text-xs sm:text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:bg-[#0F1E36] hover:text-white dark:hover:bg-[#B5945B] dark:hover:text-[#0F1E36] transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'te'
                      ? 'పూర్తి గ్యాలరీ & నవీకరణలు చూడండి →'
                      : 'View Full Gallery & Chamber Updates →'}
                  </span>
                </AppLink>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal (Keyboard + Touch Swipe Navigation) */}
      {currentLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxPhoto.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#0B1526]/90 flex items-center justify-center p-2 sm:p-4 pb-20 md:pb-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartX.current;
              touchStartX.current = null;
              if (startX === null || displayedPhotos.length <= 1) return;
              const endX = e.changedTouches[0]?.clientX ?? startX;
              const delta = endX - startX;
              if (Math.abs(delta) < 42) return;
              if (delta < 0) {
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % displayedPhotos.length
                );
              } else {
                setLightboxIndex((prev) =>
                  prev === null
                    ? 0
                    : (prev - 1 + displayedPhotos.length) % displayedPhotos.length
                );
              }
            }}
            className="relative w-full max-w-4xl bg-white dark:bg-[#11213A] border border-[#B5945B] rounded-xl overflow-hidden my-auto max-h-[88dvh] flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 bg-[#0F1E36] text-white border-b border-[#B5945B]/40 shrink-0">
              <p className="text-xs font-mono-tabular text-[#B5945B] truncate">
                {currentLightboxPhoto.category} · {currentLightboxPhoto.createdAt}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-[#1C3557] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#0B1526] flex items-center justify-center max-h-[50dvh] sm:max-h-[62vh] overflow-hidden">
              {brokenIds[currentLightboxPhoto.id] ? (
                <div className="py-16 px-6 text-center text-slate-300 space-y-2">
                  <ImageOff className="w-10 h-10 mx-auto text-[#B5945B]" />
                  <p className="text-sm">{currentLightboxPhoto.title}</p>
                </div>
              ) : (
                <img
                  src={currentLightboxPhoto.imageUrl}
                  alt={currentLightboxPhoto.alt || currentLightboxPhoto.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenIds((prev) => ({ ...prev, [currentLightboxPhoto.id]: true }))
                  }
                  className="max-h-[50dvh] sm:max-h-[62vh] w-full sm:w-auto object-contain"
                />
              )}

              {displayedPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + displayedPhotos.length) % displayedPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F1E36]/85 text-white border border-[#B5945B]/60 flex items-center justify-center hover:bg-[#0F1E36] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % displayedPhotos.length
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F1E36]/85 text-white border border-[#B5945B]/60 flex items-center justify-center hover:bg-[#0F1E36] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-y-auto">
              <div className="space-y-1 min-w-0">
                <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#0F1E36] dark:text-white">
                  {currentLightboxPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                  {currentLightboxPhoto.caption}
                </p>
              </div>
              {isAdmin && (
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(currentLightboxPhoto)}
                    className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:border-[#B5945B] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'te' ? 'సవరించండి' : 'Edit Details'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDeletePhoto(currentLightboxPhoto)}
                    className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#6B1D1D]/40 text-xs font-semibold text-[#6B1D1D] dark:text-rose-200 hover:bg-[#F9F7F2] dark:hover:bg-[#6B1D1D]/30 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'te' ? 'తొలగించండి' : 'Delete Photo'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Post Photo Modal (Authorized Admins Only) */}
      {isAdmin && showPostModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-photo-title"
          className="fixed inset-0 z-50 bg-[#0B1526]/85 flex items-center justify-center p-3 sm:p-4 pb-20 md:pb-4 overflow-y-auto"
        >
          <div className="w-full max-w-lg bg-white dark:bg-[#11213A] border border-[#B5945B] rounded-xl overflow-hidden my-auto max-h-[88dvh] flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#0F1E36] text-white border-b border-[#B5945B]/40 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h3
                  id="post-photo-title"
                  className="font-serif-display text-lg sm:text-xl font-semibold text-white"
                >
                  {lang === 'te' ? 'గ్యాలరీలో ఫోటో పోస్ట్ చేయండి' : 'Post Photo to Gallery'}
                </h3>
                <p className="text-xs text-slate-300">
                  {lang === 'te'
                    ? 'పరికరం నుండి అప్‌లోడ్ చేయండి లేదా చిత్రం URL ఇవ్వండి'
                    : 'Upload an image from your device or paste an image URL'}
                </p>
              </div>
              <button
                type="button"
                onClick={resetPostModal}
                aria-label="Close post photo dialog"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-[#1C3557] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => void handlePostPhoto(e)} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSourceMode('upload');
                    setFormError(null);
                  }}
                  className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                    sourceMode === 'upload'
                      ? 'bg-[#0F1E36] text-white border-[#0F1E36] dark:bg-[#B5945B] dark:text-[#0F1E36] dark:border-[#B5945B]'
                      : 'bg-[#F9F7F2] dark:bg-[#0B1526] text-[#334155] dark:text-slate-300 border-[#E6E1D6] dark:border-[#243A57]'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'te' ? 'ఫైల్ అప్‌లోడ్' : 'Upload File'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSourceMode('url');
                    setFormError(null);
                  }}
                  className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                    sourceMode === 'url'
                      ? 'bg-[#0F1E36] text-white border-[#0F1E36] dark:bg-[#B5945B] dark:text-[#0F1E36] dark:border-[#B5945B]'
                      : 'bg-[#F9F7F2] dark:bg-[#0B1526] text-[#334155] dark:text-slate-300 border-[#E6E1D6] dark:border-[#243A57]'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'te' ? 'చిత్రం URL' : 'Paste Image URL'}</span>
                </button>
              </div>

              {sourceMode === 'upload' ? (
                <div>
                  <label className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5">
                    {categoryInput === 'Updates'
                      ? lang === 'te'
                        ? 'ఫోటో ఎంచుకోండి (నవీకరణలకు ఐచ్ఛికం)'
                        : 'Select Image (Optional for Updates)'
                      : lang === 'te'
                        ? 'ఫోటో ఎంచుకోండి (JPG, PNG, WebP)'
                        : 'Select Image (JPG, PNG, WebP)'}
                  </label>
                  <label className="flex flex-col items-center justify-center gap-2 p-5 rounded-lg border-2 border-dashed border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] hover:border-[#B5945B] transition-colors cursor-pointer text-center">
                    <Upload className="w-5 h-5 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#0F1E36] dark:text-slate-200">
                      {uploadedFileName ||
                        (categoryInput === 'Updates'
                          ? lang === 'te'
                            ? 'ఫోటో లేకపోతే డిఫాల్ట్ ఛాంబర్ చిత్రం ఉపయోగించబడుతుంది'
                            : 'Optional: uses default Chambers visual if no image is selected'
                          : lang === 'te'
                            ? 'క్లిక్ చేసి మీ ఫోన్ లేదా కంప్యూటర్ నుండి ఫోటో ఎంచుకోండి'
                            : 'Click to choose an image from your device')}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => void handleFileChange(e)}
                      className="sr-only"
                    />
                  </label>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="gallery-url-input"
                    className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                  >
                    {categoryInput === 'Updates'
                      ? lang === 'te'
                        ? 'చిత్రం URL (నవీకరణలకు ఐచ్ఛికం)'
                        : 'Image URL (Optional for Updates)'
                      : lang === 'te'
                        ? 'చిత్రం URL (https://)'
                        : 'Image URL (https://)'}
                  </label>
                  <input
                    id="gallery-url-input"
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                  />
                </div>
              )}

              {previewUrl && (
                <div className="rounded-md overflow-hidden border border-[#E6E1D6] dark:border-[#243A57] aspect-[16/9] bg-[#0F1E36]">
                  <img
                    src={previewUrl}
                    alt="Selected gallery upload preview"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="gallery-title-input"
                    className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                  >
                    {lang === 'te' ? 'శీర్షిక *' : 'Title *'}
                  </label>
                  <input
                    id="gallery-title-input"
                    type="text"
                    required
                    maxLength={120}
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder={
                      lang === 'te' ? 'ఉదా: హైకోర్టు ఛాంబర్' : 'e.g., Chambers Library Desk'
                    }
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gallery-category-select"
                    className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                  >
                    {lang === 'te' ? 'విభాగం' : 'Category'}
                  </label>
                  <select
                    id="gallery-category-select"
                    value={categoryInput}
                    onChange={(e) => setCategoryInput(e.target.value as GalleryPhotoCategory)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                  >
                    <option value="Chamber">{CATEGORY_LABELS.Chamber[lang]}</option>
                    <option value="High Court">{CATEGORY_LABELS['High Court'][lang]}</option>
                    <option value="Consultations">{CATEGORY_LABELS.Consultations[lang]}</option>
                    <option value="Updates">{CATEGORY_LABELS.Updates[lang]}</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="gallery-caption-input"
                  className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                >
                  {lang === 'te' ? 'వివరణ' : 'Description / Caption'}
                </label>
                <textarea
                  id="gallery-caption-input"
                  rows={2}
                  maxLength={400}
                  value={captionInput}
                  onChange={(e) => setCaptionInput(e.target.value)}
                  placeholder={
                    lang === 'te'
                      ? 'చిత్రం గురించి క్లుప్త వివరణ...'
                      : 'Brief factual description for this photograph...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#6B1D1D] dark:text-rose-300">
                  {formError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E6E1D6] dark:border-[#243A57]">
                <button
                  type="button"
                  onClick={resetPostModal}
                  disabled={isSaving}
                  className="px-4 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#334155] dark:text-slate-200 cursor-pointer"
                >
                  {lang === 'te' ? 'రద్దు చేయండి' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-bold hover:bg-[#1C3557] dark:hover:bg-[#C9A86A] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isSaving
                    ? lang === 'te'
                      ? 'అప్‌లోడ్ అవుతోంది...'
                      : 'Publishing...'
                    : lang === 'te'
                      ? 'గ్యాలరీలో పోస్ట్ చేయండి'
                      : 'Publish Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Title & Description Modal (Authorized Admins Only) */}
      {isAdmin && editingPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-photo-title"
          className="fixed inset-0 z-50 bg-[#0B1526]/85 flex items-center justify-center p-3 sm:p-4 pb-20 md:pb-4 overflow-y-auto"
        >
          <div className="w-full max-w-md bg-white dark:bg-[#11213A] border border-[#B5945B] rounded-xl overflow-hidden my-auto max-h-[88dvh] flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-[#0F1E36] text-white border-b border-[#B5945B]/40 flex items-center justify-between shrink-0">
              <h3 id="edit-photo-title" className="font-serif-display text-lg sm:text-xl font-semibold">
                {lang === 'te' ? 'ఫోటో వివరాలు సవరించండి' : 'Edit Photo Title & Description'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingPhoto(null)}
                aria-label="Close edit dialog"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSaveEdit(e)} className="p-4 sm:p-6 space-y-4 overflow-y-auto">
              <div>
                <label
                  htmlFor="edit-photo-title-input"
                  className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                >
                  {lang === 'te' ? 'శీర్షిక *' : 'Photo Title *'}
                </label>
                <input
                  id="edit-photo-title-input"
                  type="text"
                  required
                  maxLength={120}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-photo-category"
                  className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                >
                  {lang === 'te' ? 'విభాగం' : 'Category'}
                </label>
                <select
                  id="edit-photo-category"
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value as GalleryPhotoCategory)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                >
                  <option value="Chamber">{CATEGORY_LABELS.Chamber[lang]}</option>
                  <option value="High Court">{CATEGORY_LABELS['High Court'][lang]}</option>
                  <option value="Consultations">{CATEGORY_LABELS.Consultations[lang]}</option>
                  <option value="Updates">{CATEGORY_LABELS.Updates[lang]}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-photo-caption"
                  className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
                >
                  {lang === 'te' ? 'వివరణ' : 'Description / Caption'}
                </label>
                <textarea
                  id="edit-photo-caption"
                  rows={3}
                  maxLength={400}
                  value={editCaption}
                  onChange={(e) => setEditCaption(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0B1526] text-sm text-[#0F1E36] dark:text-white focus:outline-none focus:border-[#B5945B]"
                />
              </div>

              {editError && (
                <p role="alert" className="text-xs font-medium text-[#6B1D1D] dark:text-rose-300">
                  {editError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#E6E1D6] dark:border-[#243A57]">
                <button
                  type="button"
                  onClick={() => setEditingPhoto(null)}
                  disabled={isUpdating}
                  className="px-4 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#334155] dark:text-slate-200 cursor-pointer"
                >
                  {lang === 'te' ? 'రద్దు చేయండి' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-bold hover:bg-[#1C3557] dark:hover:bg-[#C9A86A] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isUpdating
                    ? lang === 'te'
                      ? 'సేవ్ అవుతోంది...'
                      : 'Saving...'
                    : lang === 'te'
                      ? 'మార్పులను సేవ్ చేయండి'
                      : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete Photo Modal (Authorized Admins Only) */}
      {isAdmin && pendingDeletePhoto && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="gallery-confirm-delete-title"
          aria-describedby="gallery-confirm-delete-desc"
          className="fixed inset-0 z-[60] bg-[#0B1526]/85 flex items-center justify-center p-4"
          onClick={() => {
            if (!isDeletingPhoto) setPendingDeletePhoto(null);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F9F7F2] dark:bg-[#11213A] border border-[#B5945B] rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 bg-[#0F1E36] text-white border-b border-[#B5945B]/40 flex items-center justify-between gap-2">
              <h3 id="gallery-confirm-delete-title" className="font-serif-display text-lg font-semibold">
                {lang === 'te' ? 'ఫోటో తొలగింపు నిర్ధారణ' : 'Confirm Deletion'}
              </h3>
              <button
                type="button"
                disabled={isDeletingPhoto}
                onClick={() => setPendingDeletePhoto(null)}
                aria-label="Close delete confirmation"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded text-slate-300 hover:text-white cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p
                id="gallery-confirm-delete-desc"
                className="text-sm text-[#0F1E36] dark:text-slate-200 leading-relaxed"
              >
                {lang === 'te'
                  ? `మీరు "${pendingDeletePhoto.title}" ఫోటోను గ్యాలరీ నుండి శాశ్వతంగా తొలగించాలనుకుంటున్నారా?`
                  : `Are you sure you want to remove "${pendingDeletePhoto.title}" from the chambers gallery?`}
              </p>
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2 border-t border-[#E6E1D6] dark:border-[#243A57]">
                <button
                  type="button"
                  disabled={isDeletingPhoto}
                  onClick={() => setPendingDeletePhoto(null)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-white dark:bg-[#0B1526] text-xs font-semibold text-[#0F1E36] dark:text-slate-200 hover:border-[#B5945B] cursor-pointer disabled:opacity-50"
                >
                  {lang === 'te' ? 'రద్దు చేయండి' : 'Cancel'}
                </button>
                <button
                  type="button"
                  disabled={isDeletingPhoto}
                  onClick={() => void handleDeletePhoto(pendingDeletePhoto)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#6B1D1D] hover:bg-[#822525] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isDeletingPhoto
                      ? lang === 'te'
                        ? 'తొలగిస్తోంది...'
                        : 'Removing...'
                      : lang === 'te'
                        ? 'తొలగించండి'
                        : 'Confirm Delete'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
