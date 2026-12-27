import { describe, it, expect } from 'vitest';
import { formatErrorDetails, isChunkLoadError, isWebGLSupported } from './errorHelpers';

describe('isChunkLoadError', () => {
  it('returns true for common dynamic import / chunk load failures', () => {
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module: /assets/Scene.js'))).toBe(true);
    const chunkErr = new Error('Loading chunk 4 failed.');
    chunkErr.name = 'ChunkLoadError';
    expect(isChunkLoadError(chunkErr)).toBe(true);
    expect(isChunkLoadError(new Error('Importing a module script failed.'))).toBe(true);
    expect(isChunkLoadError(new Error('error loading dynamically imported module'))).toBe(true);
    expect(isChunkLoadError(new Error('Load failed'))).toBe(true);
  });

  it('returns false for unrelated runtime errors or nullish values', () => {
    expect(isChunkLoadError(null)).toBe(false);
    expect(isChunkLoadError(undefined)).toBe(false);
    expect(isChunkLoadError(new TypeError('Cannot read properties of undefined'))).toBe(false);
  });
});

describe('formatErrorDetails', () => {
  it('returns undefined when no error or extra info is provided', () => {
    expect(formatErrorDetails(null)).toBeUndefined();
    expect(formatErrorDetails(undefined, '   ')).toBeUndefined();
  });

  it('formats error name, message, extra stack, and current path', () => {
    const details = formatErrorDetails(new TypeError('Boom'), 'at Scene (Scene.tsx:10)');
    expect(details).toContain('TypeError: Boom');
    expect(details).toContain('at Scene (Scene.tsx:10)');
    expect(details).toContain('Path:');
  });
});

describe('isWebGLSupported', () => {
  it('returns a boolean without throwing in jsdom', () => {
    expect(typeof isWebGLSupported()).toBe('boolean');
  });
});
