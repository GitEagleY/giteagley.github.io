// Quick script to find duplicate positions in level5
import level5 from '../src/levels/level5.ts';

const positions = new Map<string, string>();
for (const block of level5.blocks) {
  const key = block.position.join(',');
  if (positions.has(key)) {
    console.log(`DUPLICATE at [${key}]: "${positions.get(key)}" and "${block.id}"`);
  }
  positions.set(key, block.id);
}
console.log('Total blocks:', level5.blocks.length);
