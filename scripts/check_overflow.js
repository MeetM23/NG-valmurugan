const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=9232',
  '--no-sandbox',
  '--disable-gpu',
  'http://localhost:3021/'
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9232/json', res => {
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
        await send('Emulation.setDeviceMetricsOverride', {
          width: 390,
          height: 844,
          deviceScaleFactor: 2,
          mobile: true
        });

        await send('Runtime.evaluate', {
          expression: `document.querySelector('button[aria-controls="mobile-nav"]').click()`
        });

        await new Promise(r => setTimeout(r, 400));

        const info = await send('Runtime.evaluate', {
          expression: `(() => {
            const el = document.elementFromPoint(355, 80);
            return {
              tag: el?.tagName,
              className: el?.className,
              outerHTML: el?.outerHTML?.slice(0, 300)
            };
          })()`,
          returnByValue: true
        });

        console.log('Element at (355, 80):', JSON.stringify(info?.result?.value, null, 2));

        const shot = await send('Page.captureScreenshot', { format: 'png' });
        if (shot?.data) {
          const outPath = path.resolve('screenshots/mobile_menu_open_perfect.png');
          fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
          console.log('Saved to', outPath);
        }

        ws.close();
        chrome.kill();
      };
    });
  });
}, 2000);
