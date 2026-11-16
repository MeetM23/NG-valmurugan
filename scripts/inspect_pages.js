const fs = require('fs');
const path = require('path');

const pages = [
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
  'src/components/sections/ContactHero.tsx',
  'src/components/ui/PageHero.tsx',
  'src/components/ui/CtaBand.tsx',
  'src/components/layout/Footer.tsx',
  'src/components/layout/Header.tsx'
];

pages.forEach(p => {
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, 'utf8');
    const directMatches = Array.from(c.matchAll(/["'](\/images\/[^"']+)["']/g));
    console.log('=== ' + p + ' ===');
    const seen = new Set();
    directMatches.forEach(m => {
      if (!m[1].includes('logo-')) {
        seen.add(m[1]);
      }
    });
    seen.forEach(s => console.log('  ' + s));
  }
});
