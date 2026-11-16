const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.json')) {
      results.push(fullPath);
    }
  });
  return results;
}

const files = walk('src');
const map = new Map();

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const matches = content.match(/['\"][^'\"\n\r]*?\.(?:jpg|png|webp|svg|jpeg)['\"]/g);
  if (matches) {
    matches.forEach(m => {
      const clean = m.replace(/['"]/g, '');
      const rel = path.relative(process.cwd(), f);
      if (!map.has(clean)) map.set(clean, new Set());
      map.get(clean).add(rel);
    });
  }
});

const sorted = Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
for (const [img, refFiles] of sorted) {
  console.log(img + ' -> ' + Array.from(refFiles).join(', '));
}
