import { GalleryPhoto, GalleryPhotoCategory } from '../types/legal';

const GALLERY_REFRESH_EVENT = 'chambers-gallery-updated';
const MAX_COMPRESSED_DATA_URL_LEN = 2_500_000;

function emitGalleryRefreshEvent() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(GALLERY_REFRESH_EVENT));
  }
}

export async function fileToCompressedDataUrl(file: File): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Unable to read the selected image file.'));
    reader.readAsDataURL(file);
  });

  if (rawDataUrl.length < 350_000) {
    return rawDataUrl;
  }

  return await new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const attempts: Array<{ maxDim: number; mime: 'image/webp' | 'image/jpeg'; quality: number }> = [
        { maxDim: 1400, mime: 'image/webp', quality: 0.84 },
        { maxDim: 1200, mime: 'image/webp', quality: 0.76 },
        { maxDim: 1100, mime: 'image/jpeg', quality: 0.8 },
        { maxDim: 880, mime: 'image/jpeg', quality: 0.72 },
      ];

      let bestCandidate = '';
      for (const step of attempts) {
        let { width, height } = img;
        if (width > step.maxDim || height > step.maxDim) {
          const scale = Math.min(step.maxDim / width, step.maxDim / height);
          width = Math.max(1, Math.round(width * scale));
          height = Math.max(1, Math.round(height * scale));
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const encoded = canvas.toDataURL(step.mime, step.quality);
        if (!bestCandidate || encoded.length < bestCandidate.length) {
          bestCandidate = encoded;
        }
        if (encoded.length <= MAX_COMPRESSED_DATA_URL_LEN) {
          resolve(encoded);
          return;
        }
      }

      if (bestCandidate && bestCandidate.length <= 3_200_000) {
        resolve(bestCandidate);
        return;
      }
      if (rawDataUrl.length <= MAX_COMPRESSED_DATA_URL_LEN) {
        resolve(rawDataUrl);
        return;
      }
      reject(new Error('Image is too large after compression. Please select a smaller image.'));
    };
    img.onerror = () => {
      if (rawDataUrl.length <= MAX_COMPRESSED_DATA_URL_LEN) {
        resolve(rawDataUrl);
      } else {
        reject(new Error('Unable to process the selected image.'));
      }
    };
    img.src = rawDataUrl;
  });
}

export async function uploadGalleryImageAuthenticated(
  file: File,
  photoId: string,
  idToken: string
): Promise<{ imageUrl: string; storagePath?: string }> {
  const compressedDataUrl = await fileToCompressedDataUrl(file);
  const res = await fetch('/api/admin/gallery/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      dataUrl: compressedDataUrl,
      photoId,
    }),
  });

  const payload = (await res.json().catch(() => ({}))) as {
    imageUrl?: string;
    storagePath?: string;
    error?: string;
  };
  if (!res.ok || !payload.imageUrl) {
    throw new Error(payload.error || 'Failed to upload gallery image.');
  }

  return {
    imageUrl: payload.imageUrl,
    storagePath: payload.storagePath,
  };
}

export function subscribePublicGallery(
  onData: (photos: GalleryPhoto[], hiddenDefaultIds: string[]) => void
): () => void {
  let active = true;

  const fetchLatest = async (forceFresh = false) => {
    try {
      const endpoint = forceFresh ? '/api/public/gallery?fresh=1' : '/api/public/gallery';
      const res = await fetch(endpoint, forceFresh ? { cache: 'no-store' } : undefined);
      if (!res.ok || !active) return;
      const data = (await res.json()) as {
        photos?: GalleryPhoto[];
        hiddenDefaultIds?: string[];
      };
      if (!active) return;
      const photos = Array.isArray(data.photos)
        ? data.photos
            .filter((p) => p && p.id && p.imageUrl)
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
        : [];
      const hiddenIds = Array.isArray(data.hiddenDefaultIds) ? data.hiddenDefaultIds : [];
      onData(photos, hiddenIds);
    } catch {
      // Non-blocking fallback to built-in gallery items
    }
  };

  void fetchLatest(false);

  const onRefresh = () => void fetchLatest(true);
  if (typeof window !== 'undefined') {
    window.addEventListener(GALLERY_REFRESH_EVENT, onRefresh);
  }

  return () => {
    active = false;
    if (typeof window !== 'undefined') {
      window.removeEventListener(GALLERY_REFRESH_EVENT, onRefresh);
    }
  };
}

export async function adminCreateGalleryPhoto(
  input: {
    id: string;
    title: string;
    caption: string;
    category: GalleryPhotoCategory;
    imageUrl: string;
    storagePath?: string;
    alt?: string;
    createdDate: string;
  },
  idToken: string
): Promise<void> {
  const serverRes = await fetch('/api/admin/gallery', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      id: input.id,
      title: input.title,
      caption: input.caption,
      category: input.category,
      imageUrl: input.imageUrl,
      storagePath: input.storagePath,
      alt: input.alt,
      createdAt: input.createdDate,
    }),
  });
  if (!serverRes.ok) {
    const errPayload = (await serverRes.json().catch(() => ({}))) as { error?: string };
    throw new Error(errPayload.error || 'Unable to publish gallery photo.');
  }
  emitGalleryRefreshEvent();
}

export async function adminEditGalleryPhoto(
  photo: GalleryPhoto,
  updates: {
    title: string;
    caption: string;
    category: GalleryPhotoCategory;
    alt?: string;
  },
  idToken: string
): Promise<void> {
  const serverRes = await fetch(`/api/admin/gallery/${encodeURIComponent(photo.id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      title: updates.title,
      caption: updates.caption,
      category: updates.category,
      alt: updates.alt,
      imageUrl: photo.imageUrl,
      createdAt: photo.createdAt,
    }),
  });
  if (!serverRes.ok) {
    const errPayload = (await serverRes.json().catch(() => ({}))) as { error?: string };
    throw new Error(errPayload.error || 'Unable to save gallery updates.');
  }
  emitGalleryRefreshEvent();
}

export async function adminDeleteGalleryPhoto(
  photo: GalleryPhoto,
  idToken: string
): Promise<void> {
  const serverRes = await fetch(
    `/api/admin/gallery/${encodeURIComponent(photo.id)}?isDefault=${photo.isDefault ? 'true' : 'false'}`,
    {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${idToken}` },
    }
  );
  if (!serverRes.ok) {
    const errPayload = (await serverRes.json().catch(() => ({}))) as { error?: string };
    throw new Error(errPayload.error || 'Unable to delete gallery photo.');
  }
  emitGalleryRefreshEvent();
}

export async function adminRestoreDefaultPhotos(
  _hiddenIds: string[],
  idToken: string
): Promise<void> {
  const serverRes = await fetch('/api/admin/gallery/reset', {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}` },
  });
  if (!serverRes.ok) {
    const errPayload = (await serverRes.json().catch(() => ({}))) as { error?: string };
    throw new Error(errPayload.error || 'Failed to restore default photos.');
  }
  emitGalleryRefreshEvent();
}
