const isDev = import.meta.env.DEV;

/**
 * Thin application logger with consistent prefix.
 * `debug` and `info` only emit in development builds; `warn` and `error` always emit.
 */
export const logger = {
  debug: (...args: unknown[]): void => {
    if (isDev) console.debug('[voxel]', ...args);
  },
  info: (...args: unknown[]): void => {
    if (isDev) console.info('[voxel]', ...args);
  },
  warn: (...args: unknown[]): void => {
    console.warn('[voxel]', ...args);
  },
  error: (...args: unknown[]): void => {
    console.error('[voxel]', ...args);
  },
};
