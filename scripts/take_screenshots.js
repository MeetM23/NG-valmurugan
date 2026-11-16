const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const targets = [
  { url: 'http://localhost:3019/', out: 'screenshots/mobile_320.png', size: '320,950' },
  { url: 'http://localhost:3019/', out: 'screenshots/mobile_360.png', size: '360,950' },
  { url: 'http://localhost:3019/', out: 'screenshots/mobile_375.png', size: '375,950' },
  { url: 'http://localhost:3019/', out: 'screenshots/mobile_390.png', size: '390,950' },
  { url: 'http://localhost:3019/', out: 'screenshots/mobile_430.png', size: '430,950' },
  { url: 'http://localhost:3019/', out: 'screenshots/desktop.png', size: '1440,1100' }
];

targets.forEach(t => {
  const fullOut = path.resolve(t.out);
  try {
    execFileSync(chromePath, [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--force-device-scale-factor=1',
      `--screenshot=${fullOut}`,
      `--window-size=${t.size}`,
      t.url
    ]);
    console.log(`Captured ${t.out}: ${fs.statSync(fullOut).size} bytes`);
  } catch (err) {
    console.error(`Failed ${t.out}:`, err.message);
  }
});
