const fs = require('fs');
const path = require('path');

const levelsDir = path.join(__dirname, '../src/levels');
const files = ['level1.ts', 'level2.ts', 'level3.ts', 'level4.ts', 'level5.ts'];

for (const file of files) {
  const filePath = path.join(levelsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Change ballStart from y=1.5 to y=2.5
  content = content.replace(/ballStart:\s*\[([^,]+),\s*1\.5,\s*([^\]]+)\]/, 'ballStart: [$1, 2.5, $2]');

  // For walls and obstacles, we want to change position: [x, y, z]
  // We should NOT touch finishPosition.
  // We can just use a regex replacer that looks for `position:` to only target block positions.
  
  content = content.replace(/position:\s*\[([^,]+),\s*([^,]+),\s*([^\]]+)\]/g, (match, x, y, z) => {
    // Convert y to a float
    let yVal = parseFloat(y.trim());
    
    // In Level 4, we have y=0.6, 1.2
    if (yVal === 0.5) yVal = 1.0;
    else if (yVal === 1.5) yVal = 2.0;
    else if (yVal === 0.6) yVal = 1.0;
    else if (yVal === 1.2) yVal = 1.5;
    else if (yVal === 1.0) yVal = 1.5; // for level 4 removable-1 which was at 1.0
    else if (yVal === 2.0) yVal = 2.5; // for level 4 removable-arch-1 which was at 2.0

    // Keep it as a formatted string: if it was an integer, maybe append .0, but simple toString() is fine.
    // Let's use 1.0, 2.0 for clarity.
    let yStr = Number.isInteger(yVal) ? yVal.toFixed(1) : yVal.toString();
    
    // If it was already exactly 0 or something else, we preserve it. 
    // Wait, if yVal === 0, it doesn't match any condition, so yVal stays 0.
    // If yVal === 0, Number.isInteger(0) is true, so it becomes "0.0".
    // "0" is fine. We can just check if yVal changed.
    
    let oldYVal = parseFloat(y.trim());
    if (yVal !== oldYVal) {
      return `position: [${x}, ${yStr}, ${z}]`;
    }
    return match; // unchanged
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}`);
}
