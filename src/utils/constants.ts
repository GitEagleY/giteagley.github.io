export const BLOCK_SIZE = 1;
export const BALL_RADIUS = 0.35;
export const GRAVITY = -9.81;

export const STAR_THRESHOLDS = {
  /** 3 stars: time <= parTime. */
  THREE_STAR_TIME_MULTIPLIER: 1.0,
  /** 2 stars: time <= parTime * 1.5. */
  TWO_STAR_TIME_MULTIPLIER: 1.5,
  /** 3 stars: removals <= optimalRemovals. */
  THREE_STAR_REMOVALS_MULTIPLIER: 1.0,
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

export const LOCAL_STORAGE_KEY = 'voxelRollingSave';
export const AUDIO_STORAGE_KEY = 'voxelRollingAudio';
