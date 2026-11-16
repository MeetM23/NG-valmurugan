const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=9234',
  '--no-sandbox',
  '--disable-gpu',
  'http://localhost:3022/'
]);

const devices = [
  { name: 'mobile_390_new', width: 390, height: 844, mobile: true },
  { name: 'mobile_320_new', width: 320, height: 800, mobile: true },
  { name: 'tablet_768_new', width: 768, height: 1024, mobile: false },
  { name: 'desktop_1440_new', width: 1440, height: 900, mobile: false }
];

setTimeout(() => {
  http.get('http://127.0.0.1:9234/json', res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', async () => {
      const list = JSON.parse(d);
      const target = list.find(p => p.type === 'page');
      if (!target) return chrome.kill();

      const ws = new WebSocket(target.webSocketDebuggerUrl);
      let id = 1;

      const send = (method, params = {}) => new Promise(resolve => {
        const curId = id++;
        const handler = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.id === curId) {
            ws.removeEventListener('message', handler);
            resolve(msg.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id: curId, method, params }));
      });

      ws.onopen = async () => {
        for (const dev of devices) {
          await send('Emulation.setDeviceMetricsOverride', {
            width: dev.width,
            height: dev.height,
            deviceScaleFactor: 2,
            mobile: dev.mobile
          });

          await new Promise(r => setTimeout(r, 200));

          const shot = await send('Page.captureScreenshot', { format: 'png' });
          if (shot?.data) {
            const outPath = path.resolve(`screenshots/${dev.name}.png`);
            fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
            console.log(`Saved ${dev.name}.png`);
          }
        }

        ws.close();
        chrome.kill();
      };
    });
  }).on('error', err => {
    console.error('Error:', err.message);
    chrome.kill();
  });
}, 2000);
