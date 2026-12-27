const CHUNK_ERROR_PATTERNS = [
  /ChunkLoadError/i,
  /Failed to fetch dynamically imported module/i,
  /Importing a module script failed/i,
  /error loading dynamically imported module/i,
  /Unable to preload CSS/i,
  /^Load failed$/i,
];

/**
 * Detects failures caused by lazy-loaded Vite/JS chunks failing to fetch
 * (e.g. offline mode, transient network drop, or stale deployment manifest).
 */
export function isChunkLoadError(error: Error | null | undefined): boolean {
  if (!error) return false;
  return CHUNK_ERROR_PATTERNS.some(
    (pattern) => pattern.test(error.name) || pattern.test(error.message)
  );
}

/**
 * Safely checks whether WebGL (2 or 1) is available in the current browser
 * without leaving an extra active context hanging.
 */
export function isWebGLSupported(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (!('WebGL2RenderingContext' in window) && !('WebGLRenderingContext' in window)) {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Formats error metadata concisely for the collapsible technical details block.
 */
export function formatErrorDetails(
  error: Error | null | undefined,
  extra?: string
): string | undefined {
  const parts: string[] = [];

  if (error) {
    const header = [error.name, error.message].filter(Boolean).join(': ');
    if (header) parts.push(header);
  }

  if (extra) {
    const trimmed = extra.trim();
    if (trimmed) parts.push(trimmed);
  }

  if (parts.length === 0) return undefined;

  if (typeof window !== 'undefined' && window.location?.pathname) {
    parts.push(`Path: ${window.location.pathname}`);
  }

  return parts.join('\n\n');
}
