export const BLOCK_SIZE = 1;
export const BALL_RADIUS = 0.35;
export const GRAVITY = -9.81;
export const ISOMETRIC_CAMERA_POSITION = [20, 20, 20] as const;
export const ISOMETRIC_CAMERA_TARGET = [0, 0, 0] as const;

export const STAR_THRESHOLDS = {
  THREE_STAR_TIME_MULTIPLIER: 1.0,   // <= parTime
  TWO_STAR_TIME_MULTIPLIER: 1.5,     // <= parTime * 1.5
  THREE_STAR_REMOVALS_MULTIPLIER: 1.0,  // <= optimalRemovals
} as const;

// Default ball speed — "Normal" preset
export const BALL_LAUNCH_SPEED = 6.5;

// Speed presets: Slow / Normal / Fast / Chaos
export const SPEED_PRESETS = [
  { label: 'Slow',   value: 3.5 },
  { label: 'Normal', value: 6.5 },
  { label: 'Fast',   value: 10.0 },
  { label: 'Chaos',  value: 15.0 },
] as const;

export const FAIL_Y_THRESHOLD = -5;

export const COLORS = {
  REMOVABLE_BLOCK: '#FFD700',
  REMOVABLE_BLOCK_EMISSIVE: '#FF8C00',
  STATIC_BLOCK: '#4a90d9',
  FLOOR_BLOCK: '#2d5a27',
  FINISH: '#00ff88',
  BALL: '#C0C0C0',
} as const;

export const LOCAL_STORAGE_KEY = 'voxelRollingSave';
