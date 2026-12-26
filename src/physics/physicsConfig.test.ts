import { describe, it, expect } from 'vitest';
import { getBallAppearance } from './physicsConfig';
import { SPEED_PRESETS } from '../utils/constants';

describe('getBallAppearance', () => {
  it('assigns a unique color to every speed preset', () => {
    const colors = SPEED_PRESETS.map((p) => getBallAppearance(p.value).color.toLowerCase());
    expect(new Set(colors).size).toBe(SPEED_PRESETS.length);
  });

  it('never reuses removable block gold (#FFD700) or bumper green (#4ade80)', () => {
    for (const preset of SPEED_PRESETS) {
      const color = getBallAppearance(preset.value).color.toLowerCase();
      expect(color).not.toBe('#ffd700');
      expect(color).not.toBe('#4ade80');
    }
  });
});
