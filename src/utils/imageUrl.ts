const DRIVE_ID_PATTERN = /^[a-zA-Z0-9_-]{10,120}$/;

/**
 * Extracts a Google Drive file ID from common Google Drive share/view/direct links:
 * - https://drive.google.com/file/d/<ID>/view?usp=sharing
 * - https://drive.google.com/file/d/<ID>/view?usp=drive_link
 * - https://drive.google.com/open?id=<ID>
 * - https://drive.google.com/uc?export=view&id=<ID>
 * - https://drive.google.com/thumbnail?id=<ID>&sz=w1600
 * - https://drive.usercontent.google.com/download?id=<ID>
 * - https://lh3.googleusercontent.com/d/<ID>
 */
export function extractGoogleDriveFileId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();

  // Case 1: lh3.googleusercontent.com/d/<ID>(=w1600...)
  if (host === 'lh3.googleusercontent.com' || host.endsWith('.googleusercontent.com')) {
    const match = parsed.pathname.match(/^\/d\/([a-zA-Z0-9_-]{10,120})/);
    if (match && DRIVE_ID_PATTERN.test(match[1])) {
      return match[1];
    }
    const idParam = parsed.searchParams.get('id');
    if (idParam && DRIVE_ID_PATTERN.test(idParam)) {
      return idParam;
    }
    return null;
  }

  // Case 2: drive.google.com / drive.usercontent.google.com / docs.google.com
  if (
    host === 'drive.google.com' ||
    host === 'drive.usercontent.google.com' ||
    host === 'docs.google.com'
  ) {
    // /file/d/<ID>/... or /d/<ID>/...
    const pathMatch = parsed.pathname.match(/\/(?:file\/)?d\/([a-zA-Z0-9_-]{10,120})/);
    if (pathMatch && DRIVE_ID_PATTERN.test(pathMatch[1])) {
      return pathMatch[1];
    }
    // ?id=<ID> (open, uc, thumbnail, download)
    const idParam = parsed.searchParams.get('id');
    if (idParam && DRIVE_ID_PATTERN.test(idParam)) {
      return idParam;
    }
  }

  return null;
}

/**
 * Converts a Google Drive share link into a direct high-res embeddable image URL.
 * Non-Drive URLs are returned unchanged (trimmed).
 */
export function normalizeImageUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  const driveId = extractGoogleDriveFileId(trimmed);
  if (driveId) {
    return `https://lh3.googleusercontent.com/d/${driveId}=w1600`;
  }
  return trimmed;
}

/**
 * Secondary Google Drive image endpoint if lh3.googleusercontent.com fails to load.
 */
export function getGoogleDriveFallbackUrl(rawUrl: string): string | null {
  const driveId = extractGoogleDriveFileId(rawUrl);
  if (!driveId) return null;
  const fallback = `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`;
  if (rawUrl.trim() === fallback) return null;
  return fallback;
}

/**
 * Parses a multi-line or comma-separated list of image links (including Google Drive links)
 * into clean normalized URLs.
 */
export function parseImageLinkInput(input: string): string[] {
  return input
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter((s) => s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/'))
    .map(normalizeImageUrl)
    .filter(Boolean);
}
