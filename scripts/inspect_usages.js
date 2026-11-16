const fs = require('fs');

const files = [
  'src/app/page.tsx',
  'src/app/about/page.tsx',
  'src/app/manufacturing/page.tsx',
  'src/app/infrastructure/page.tsx',
  'src/app/products/page.tsx',
  'src/components/sections/ProductCatalog.tsx',
  'src/app/international-business/page.tsx',
  'src/app/markets/page.tsx',
  'src/app/quality/page.tsx',
  'src/app/downloads/page.tsx',
  'src/app/contact/page.tsx',
  'src/components/sections/ContactHero.tsx'
];

files.forEach(file => {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    if (line.includes('/images/') && !line.includes('logo-')) {
      console.log(`[${file}:${idx + 1}] ${line.trim()}`);
      // Print 2 lines before and 2 lines after
      const start = Math.max(0, idx - 2);
      const end = Math.min(lines.length - 1, idx + 4);
      for (let i = start; i <= end; i++) {
        console.log(`   ${i + 1}: ${lines[i]}`);
      }
      console.log('---');
    }
  });
});
