import * as THREE from 'three';

export type VoxelTextureKind = 'floor' | 'static' | 'bumper' | 'removable';

export interface ThemePalette {
  /** Top cap of decorative plinths. */
  plinthTop: string;
  /** Masonry/soil side of decorative plinths. */
  plinthSide: string;
  /** Primary foliage / prop color. */
  primary: string;
  /** Secondary highlight / darker variant. */
  secondary: string;
  /** Accent (flowers, snow, embers, autumn gold). */
  accent: string;
  /** Emissive glow for animated accents (e.g. volcanic crystals). */
  emissive: string;
  /** Pebble / rock color on plinths. */
  pebble: string;
}

const THEME_PALETTES: Record<string, ThemePalette> = {
  meadow: {
    plinthTop: '#3a8c3a',
    plinthSide: '#8c6244',
    primary: '#22c55e',
    secondary: '#15803d',
    accent: '#86efac',
    emissive: '#000000',
    pebble: '#94a3b8',
  },
  autumn: {
    plinthTop: '#b45309',
    plinthSide: '#6b4226',
    primary: '#ea580c',
    secondary: '#9a3412',
    accent: '#fbbf24',
    emissive: '#000000',
    pebble: '#a8a29e',
  },
  snowy: {
    plinthTop: '#e0f2fe',
    plinthSide: '#475569',
    primary: '#0f766e',
    secondary: '#115e59',
    accent: '#f8fafc',
    emissive: '#38bdf8',
    pebble: '#bae6fd',
  },
  volcanic: {
    plinthTop: '#450a0a',
    plinthSide: '#292524',
    primary: '#f97316',
    secondary: '#dc2626',
    accent: '#fde047',
    emissive: '#ff4500',
    pebble: '#57534e',
  },
};

export function getThemePalette(theme: string): ThemePalette {
  return THEME_PALETTES[theme] ?? THEME_PALETTES.meadow;
}

const textureCache = new Map<string, THREE.CanvasTexture>();

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function shade(hex: string, factor: number): string {
  const [r, g, b] = parseHex(hex);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(r * factor)}, ${clamp(g * factor)}, ${clamp(b * factor)})`;
}

function drawFloorTexture(ctx: CanvasRenderingContext2D, base: string, theme: string): void {
  const size = 16;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Subtle Mekorama chamfered border
  ctx.fillStyle = shade(base, 1.18);
  ctx.fillRect(0, 0, size, 1);
  ctx.fillRect(0, 0, 1, size);
  ctx.fillStyle = shade(base, 0.78);
  ctx.fillRect(0, size - 1, size, 1);
  ctx.fillRect(size - 1, 0, 1, size);

  // Inner pixel tile seam
  ctx.fillStyle = shade(base, 0.9);
  ctx.fillRect(2, 2, size - 4, 1);
  ctx.fillRect(2, 2, 1, size - 4);

  // Theme-specific crisp pixel speckles (Google Dino minimalism)
  const palette = getThemePalette(theme);
  const lightSpeck = theme === 'volcanic' ? '#f97316' : shade(base, 1.24);
  const darkSpeck = shade(base, 0.74);

  const dots: Array<[number, number, string]> =
    theme === 'snowy'
      ? [
          [4, 4, '#ffffff'],
          [11, 5, '#ffffff'],
          [7, 10, '#e0f2fe'],
          [12, 12, '#ffffff'],
          [5, 11, darkSpeck],
        ]
      : theme === 'volcanic'
        ? [
            [3, 6, darkSpeck],
            [4, 7, darkSpeck],
            [5, 7, lightSpeck],
            [10, 4, darkSpeck],
            [11, 5, darkSpeck],
            [9, 11, lightSpeck],
            [10, 11, darkSpeck],
          ]
        : theme === 'autumn'
          ? [
              [4, 5, palette.accent],
              [11, 4, '#f97316'],
              [6, 11, darkSpeck],
              [10, 10, palette.accent],
              [3, 12, '#dc2626'],
            ]
          : [
              [3, 4, lightSpeck],
              [4, 4, lightSpeck],
              [11, 5, lightSpeck],
              [6, 10, darkSpeck],
              [12, 11, lightSpeck],
              [8, 7, shade(base, 1.12)],
            ];

  for (const [x, y, color] of dots) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  }
}

function drawStaticMasonryTexture(ctx: CanvasRenderingContext2D, base: string): void {
  const size = 16;
  const mortar = shade(base, 0.68);
  const hi = shade(base, 1.18);
  const mid = shade(base, 0.94);

  // Fill mortar background
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, size, size);

  // 4 staggered brick courses (Mekorama diorama feel)
  const rowHeight = 4;
  for (let row = 0; row < 4; row++) {
    const y = row * rowHeight;
    const offset = row % 2 === 0 ? 0 : 4;
    for (let bx = -4; bx < size + 4; bx += 8) {
      const x = bx + offset;
      ctx.fillStyle = row % 2 === 0 ? base : mid;
      ctx.fillRect(x + 1, y + 1, 7, rowHeight - 1);
      // Top bevel highlight per brick
      ctx.fillStyle = hi;
      ctx.fillRect(x + 1, y + 1, 7, 1);
    }
  }

  // Crisp outer rim
  ctx.fillStyle = shade(base, 1.24);
  ctx.fillRect(0, 0, size, 1);
  ctx.fillStyle = shade(base, 0.62);
  ctx.fillRect(0, size - 1, size, 1);
}

function drawBumperTexture(ctx: CanvasRenderingContext2D, base: string): void {
  const size = 16;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Outer steel-tinted rim
  ctx.fillStyle = shade(base, 1.28);
  ctx.fillRect(0, 0, size, 1);
  ctx.fillRect(0, 0, 1, size);
  ctx.fillStyle = shade(base, 0.65);
  ctx.fillRect(0, size - 1, size, 1);
  ctx.fillRect(size - 1, 0, 1, size);

  // Diagonal chevron glint lines
  ctx.fillStyle = shade(base, 1.35);
  for (let i = 2; i < 14; i += 2) {
    ctx.fillRect(i, 15 - i, 2, 1);
  }

  // Corner rivets
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(2, 2, 1, 1);
  ctx.fillRect(13, 2, 1, 1);
  ctx.fillRect(2, 13, 1, 1);
  ctx.fillRect(13, 13, 1, 1);
}

function drawRemovableTexture(ctx: CanvasRenderingContext2D, base: string): void {
  const size = 16;
  ctx.fillStyle = shade(base, 0.85);
  ctx.fillRect(0, 0, size, size);

  // Bright gold outer frame so removable blocks stand out crisply
  ctx.fillStyle = shade(base, 1.25);
  ctx.fillRect(0, 0, size, 2);
  ctx.fillRect(0, 0, 2, size);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(0, size - 2, size, 2);
  ctx.fillRect(size - 2, 0, 2, size);

  // Recessed inner square
  ctx.fillStyle = base;
  ctx.fillRect(3, 3, size - 6, size - 6);

  // Inner corner shine pixels
  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(3, 3, 2, 1);
  ctx.fillRect(3, 3, 1, 2);
  // Subtle center pip
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(7, 7, 2, 2);
}

/**
 * Generates (and caches) a crisp 16×16 procedural CanvasTexture for a voxel block.
 * Returns null in non-DOM environments (e.g. headless Node tests).
 */
export function getVoxelTexture(
  kind: VoxelTextureKind,
  baseColor: string,
  theme = 'meadow'
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;

  const key = `${kind}:${baseColor}:${theme}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = false;

  switch (kind) {
    case 'floor':
      drawFloorTexture(ctx, baseColor, theme);
      break;
    case 'static':
      drawStaticMasonryTexture(ctx, baseColor);
      break;
    case 'bumper':
      drawBumperTexture(ctx, baseColor);
      break;
    case 'removable':
      drawRemovableTexture(ctx, baseColor);
      break;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  textureCache.set(key, texture);
  return texture;
}
