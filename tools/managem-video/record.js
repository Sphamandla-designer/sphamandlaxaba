// ManaGEM click-through for the case-study hero, recorded from the Round 2 prototype
// (prototypes/managem.html, demo data). Same method as the FINOS click-through on
// axchannels: the prototype runs K times slower (CSS animations through DevTools, the
// scripted cursor and pauses) while full 2x screenshots are captured, each stamped
// with its real time; encode.py retimes them to ~10 s at 60 fps.
//
// Usage (repository served on :8090):
//   python3 -m http.server 8090
//   node tools/managem-video/record.js /tmp/managem-frames
//   python3 tools/managem-video/encode.py /tmp/managem-frames
//
// Path: Dashboard → My tasks → Site jobs → a job record → its Invoices & payments tab
// → Invoices → back to Dashboard, so the loop closes where it opens.
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = process.argv[2];
const URL = process.env.PROTO || 'http://localhost:8090/prototypes/managem.html';
const K = 8; // slow-motion factor; must match encode.py
if (!OUT) { console.error('usage: node record.js <empty output folder>'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
if (fs.readdirSync(OUT).length) { console.error(OUT + ' is not empty; pass a new folder'); process.exit(1); }

// A visible cursor and a click ring, as in the FINOS recording (the prototype hides neither).
const CURSOR = `
(() => {
  const add = () => {
    const c = document.createElement('div');
    c.id = '__cur';
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2 L4 21 L9 16.5 L12.6 24 L16 22.4 L12.5 15 L19 15 Z" fill="#0a0a0a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(900px, 520px)', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.25))' });
    const ring = document.createElement('div');
    ring.id = '__ring';
    Object.assign(ring.style, { position: 'fixed', left: '0', top: '0', width: '34px', height: '34px', margin: '-17px 0 0 -17px', borderRadius: '50%', border: '2px solid #e0301e', zIndex: 2147483646, pointerEvents: 'none', opacity: '0', transform: 'translate(-100px,-100px) scale(.3)' });
    document.body.append(ring, c);
    addEventListener('mousemove', (e) => { c.style.transform = 'translate(' + (e.clientX - 4) + 'px,' + (e.clientY - 2) + 'px)'; }, true);
    addEventListener('mousedown', (e) => {
      ring.style.transition = 'none'; ring.style.opacity = '1';
      ring.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) scale(.3)';
      ring.getBoundingClientRect();
      ring.style.transition = 'transform 420ms cubic-bezier(.2,.7,.2,1), opacity 420ms ease';
      ring.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) scale(1.25)'; ring.style.opacity = '0';
    }, true);
  };
  if (document.body) add(); else addEventListener('DOMContentLoaded', add);
})();`;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.addInitScript(CURSOR);
  await p.goto(URL, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  // The prototype opens on its log-in screen; "Try the demo" signs in with demo data.
  await p.getByRole('button', { name: /Try the demo/ }).click();
  await p.waitForTimeout(2000);
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Animation.enable');
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / K });

  let n = 0, rec = false, loop = null; const frames = [];
  const startRec = () => { rec = true; loop = (async () => {
    while (rec) {
      const t0 = Date.now();
      const s = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
      const file = `${OUT}/f${String(n++).padStart(5, '0')}.png`;
      fs.writeFile(file, Buffer.from(s.data, 'base64'), () => {});
      frames.push([file, (t0 + Date.now()) / 2000]);
    }
  })(); };

  let cx = 900, cy = 520;
  const hold = (vs) => p.waitForTimeout(vs * K * 1000);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const glide = async (x, y, vs) => {
    const steps = Math.max(6, Math.round(vs * 60)), x0 = cx, y0 = cy;
    for (let i = 1; i <= steps; i++) {
      const t = ease(i / steps);
      await p.mouse.move(x0 + (x - x0) * t, y0 + (y - y0) * t);
      await p.waitForTimeout((vs * K * 1000) / steps);
    }
    cx = x; cy = y;
  };
  const centre = async (loc) => { const bb = await loc.boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const clickAt = async () => { await p.mouse.down(); await p.waitForTimeout(40 * K); await p.mouse.up(); };
  const visible = (text) => p.getByText(text, { exact: typeof text === 'string' }).filter({ visible: true }).first();
  const go = async (text, vs = 0.32) => { const [x, y] = await centre(visible(text)); await glide(x, y, vs); await clickAt(); };

  await p.mouse.move(cx, cy);
  startRec();
  await hold(0.7);                                        // Dashboard

  await go('My tasks'); await hold(1.0);                  // everything waiting, grouped by reason
  await go('Site jobs'); await hold(0.35);
  await go('MG-0104'); await hold(0.95);                  // one record: stages across the top, tabs below
  await go(/^Invoices & payments/, 0.3); await hold(0.6);
  await go('Invoices'); await hold(1.1);                  // totals first, status and Sage sync on every row
  await go('Dashboard', 0.4); await hold(0.5);            // back where the loop starts

  rec = false; await loop; await p.waitForTimeout(1500);
  fs.writeFileSync(`${OUT}/frames.json`, JSON.stringify(frames));
  console.log('frames', frames.length, 'real s', (frames[frames.length - 1][1] - frames[0][1]).toFixed(1));
  await b.close();
})();
