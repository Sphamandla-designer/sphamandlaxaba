// Click-through films for the homepage's Selected work cards, recorded the same
// way as the ManaGEM film (tools/managem-video): the page runs K times slower (CSS
// animations through DevTools, the scripted pointer and pauses) while full 2x
// screenshots are captured, each stamped with its real time; encode.py retimes
// them to the target length at 60 fps.
//
// Usage:
//   python3 -m http.server 8765                       (this repository)
//   python3 -m http.server 8091                       (in a checkout of Sphamandla-designer/gemis-site, for gemis)
//   node tools/click-through/record.js wastemart /tmp/wm-frames
//   node tools/click-through/record.js gemis /tmp/gm-frames
//   python3 tools/click-through/encode.py wastemart /tmp/wm-frames
//   python3 tools/click-through/encode.py gemis /tmp/gm-frames
//
// wastemart: prototypes/wastemart.html at phone size, with a touch indicator.
//   Jobs → a job → check in → capture details → customer sign-off → save manifest
//   → back to Jobs. The prototype's signature pad loses its first stroke (the canvas
//   is replaced on re-render), so the signature is also painted onto the pad
//   that is on screen, in step with the pointer.
// gemis: the GEMIS HTML/CSS reference build (gemis-site repository), desktop.
//   Home → scroll → Solutions → Custom software → Case studies → Our story → Home.
// gemis-hero: the same build, longer, for the case-study hero (work/gemis/).
//   Home → scroll the services and how-we-work → Solutions → Custom software →
//   Case studies → Our story → Contact → the enquiry form: a work email checked as
//   the visitor leaves it, corrected, a choice made → back Home. Nothing is sent.
//   Stays above the client, testimonial and team sections (no client or staff names).
const { chromium } = require('playwright');
const fs = require('fs');

const [FLOW, OUT] = process.argv.slice(2);
const K = FLOW === 'gemis-hero' ? 14 : 8; // slow-motion factor; must match encode.py
if (!['wastemart', 'gemis', 'gemis-hero'].includes(FLOW) || !OUT) { console.error('usage: node record.js <wastemart|gemis|gemis-hero> <empty output folder>'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
if (fs.readdirSync(OUT).length) { console.error(OUT + ' is not empty; pass a new folder'); process.exit(1); }

const CFG = {
  wastemart: { url: process.env.PROTO || 'http://localhost:8765/prototypes/wastemart.html', viewport: { width: 390, height: 844 }, touch: true },
  gemis: { url: process.env.SITE || 'http://localhost:8091/', viewport: { width: 1440, height: 900 }, touch: false },
  'gemis-hero': { url: process.env.SITE || 'http://localhost:8091/', viewport: { width: 1440, height: 900 }, touch: false },
}[FLOW];

// A visible pointer: an arrow for the desktop site, a soft dot for the phone, and a ring on press.
const POINTER = (touch) => `
(() => {
  const add = () => {
    const c = document.createElement('div');
    c.id = '__cur';
    if (${touch}) {
      Object.assign(c.style, { position: 'fixed', left: '0', top: '0', width: '34px', height: '34px', margin: '-17px 0 0 -17px', borderRadius: '50%', background: 'rgba(20,20,24,.28)', boxShadow: '0 0 0 2px rgba(255,255,255,.85)', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(195px, 600px)' });
    } else {
      c.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2 L4 21 L9 16.5 L12.6 24 L16 22.4 L12.5 15 L19 15 Z" fill="#0a0a0a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(900px, 520px)', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.25))' });
    }
    const ring = document.createElement('div');
    ring.id = '__ring';
    Object.assign(ring.style, { position: 'fixed', left: '0', top: '0', width: '34px', height: '34px', margin: '-17px 0 0 -17px', borderRadius: '50%', border: '2px solid #ffffff', boxShadow: '0 0 0 1px rgba(0,0,0,.35)', zIndex: 2147483646, pointerEvents: 'none', opacity: '0', transform: 'translate(-100px,-100px) scale(.3)' });
    document.body.append(ring, c);
    addEventListener('mousemove', (e) => { c.style.transform = ${touch} ? 'translate(' + e.clientX + 'px,' + e.clientY + 'px)' : 'translate(' + (e.clientX - 4) + 'px,' + (e.clientY - 2) + 'px)'; }, true);
    addEventListener('mousedown', (e) => {
      ring.style.transition = 'none'; ring.style.opacity = '1';
      ring.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) scale(.3)';
      ring.getBoundingClientRect();
      ring.style.transition = 'transform 420ms cubic-bezier(.2,.7,.2,1), opacity 420ms ease';
      ring.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px) scale(1.4)'; ring.style.opacity = '0';
    }, true);
  };
  if (document.body) add(); else addEventListener('DOMContentLoaded', add);
})();`;

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: CFG.viewport, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.addInitScript(POINTER(CFG.touch));
  // gemis-hero: the client-logo row under the home hero is left out, as in the
  // case study's other captures (this repository is public: no client names).
  if (FLOW === 'gemis-hero') await p.addInitScript(() => { const st = () => { const e = document.createElement('style'); e.textContent = '.hx-num{display:none!important}'; document.head.append(e); }; if (document.head) st(); else addEventListener('DOMContentLoaded', st); });
  await p.goto(CFG.url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);

  const btn = (name) => p.getByRole('button', { name }).filter({ visible: true }).first();
  const txt = (t) => p.getByText(t).filter({ visible: true }).first();

  // Untimed setup, before recording starts.
  if (FLOW === 'wastemart') {
    await p.waitForTimeout(2500); // splash
    await txt(/^Log in$/).click(); await p.waitForTimeout(800);
    await txt(/Select Vehicle/).click(); await p.waitForTimeout(500);
    await txt(/CT-WM-417/).click(); await txt(/Use this vehicle/).click(); await p.waitForTimeout(500);
    await btn(/^Start Day$/).click(); await p.waitForTimeout(500);
    await btn(/Yes, Start Day/).click(); await p.waitForTimeout(6000); // let the toast go
  }

  // A navigation can swap the page's renderer and drop the session; reattach and
  // slow the animations again when that happens.
  let cdp;
  const attach = async () => {
    cdp = await ctx.newCDPSession(p);
    await cdp.send('Animation.enable');
    await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / K });
  };
  await attach();
  p.on('load', () => { attach().catch(() => {}); });

  // gemis-hero is captured at full device resolution (2x); the others at CSS size.
  const SHOT = FLOW === 'gemis-hero'
    ? { format: 'png', optimizeForSpeed: true, clip: { x: 0, y: 0, ...CFG.viewport, scale: 2 } }
    : { format: 'png', optimizeForSpeed: true };
  let n = 0, rec = false, loop = null; const frames = [];
  const startRec = () => { rec = true; loop = (async () => {
    while (rec) {
      const t0 = Date.now();
      // A capture in flight when the page navigates can stall for good; skip it.
      // A clip is in document coordinates, so it follows the scroll position.
      let opt = SHOT;
      if (SHOT.clip) { const m = await cdp.send('Page.getLayoutMetrics').catch(() => null); if (!m) continue; opt = { ...SHOT, clip: { ...SHOT.clip, x: m.cssVisualViewport.pageX, y: m.cssVisualViewport.pageY } }; }
      const s = await Promise.race([cdp.send('Page.captureScreenshot', opt).catch(() => null), new Promise((r) => setTimeout(() => r(null), 2500))]);
      if (!s) continue;
      const file = `${OUT}/f${String(n++).padStart(5, '0')}.png`;
      fs.writeFile(file, Buffer.from(s.data, 'base64'), () => {});
      frames.push([file, (t0 + Date.now()) / 2000]);
    }
  })(); };

  let cx = CFG.touch ? 195 : 900, cy = CFG.touch ? 600 : 520;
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
  const wheel = async (dy, vs) => { const steps = Math.round(vs * 60); for (let i = 0; i < steps; i++) { await p.mouse.wheel(0, dy / steps); await p.waitForTimeout((vs * K * 1000) / steps); } };
  // A target below the fold (or under the sticky footer) is scrolled to first, as a person would.
  const reveal = async (loc) => {
    const vh = CFG.viewport.height, bb = await loc.boundingBox();
    const seen = await loc.evaluate((el) => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y < 0 || y > innerHeight) return false; const hit = document.elementFromPoint(x, y); return !!hit && (el === hit || el.contains(hit)); });
    if (!seen) { await glide(CFG.viewport.width / 2, vh * 0.5, 0.2); await wheel(bb.y + bb.height / 2 - vh * 0.45, 0.45); await hold(0.15); }
  };
  const tap = async (loc, vs = 0.32) => { await reveal(loc); const [x, y] = await centre(loc); await glide(x, y, vs); await clickAt(); };

  await p.mouse.move(cx, cy);
  startRec();

  if (FLOW === 'wastemart') {
    await hold(0.7);                                           // the day's jobs, in order
    await tap(txt(/Parkview Grocers — Bellville/)); await hold(0.75); // the job: site, what to collect
    await tap(btn(/Confirm & Check In/)); await hold(0.25);
    await tap(btn(/Yes, Check In/), 0.25); await hold(0.45);
    await tap(btn(/^Capture Details/)); await hold(0.7);       // manifest, bins, evidence
    await tap(btn(/View \/ Edit Sign-Off/), 0.35); await hold(0.3);
    // The customer signs.
    const pad = await p.locator('canvas').filter({ visible: true }).first().boundingBox();
    const pts = Array.from({ length: 34 }, (_, i) => [pad.x + 36 + i * 7.5, pad.y + pad.height * (0.62 - 0.22 * Math.sin(i / 2.6) - (i > 26 ? 0.08 : 0))]);
    await glide(pts[0][0], pts[0][1], 0.25); await p.mouse.down();
    for (let i = 1; i < pts.length; i++) {
      await p.mouse.move(pts[i][0], pts[i][1]);
      await p.evaluate(([a, b2]) => {
        const cv = [...document.querySelectorAll('canvas')].find((x) => x.offsetParent); if (!cv) return;
        const r = cv.getBoundingClientRect(), sx = cv.width / r.width, sy = cv.height / r.height, g = cv.getContext('2d');
        g.lineWidth = 2.5; g.lineCap = 'round'; g.strokeStyle = '#0f2f2b';
        g.beginPath(); g.moveTo((a[0] - r.left) * sx, (a[1] - r.top) * sy); g.lineTo((b2[0] - r.left) * sx, (b2[1] - r.top) * sy); g.stroke();
      }, [pts[i - 1], pts[i]]);
      await p.waitForTimeout((0.55 * K * 1000) / pts.length);
    }
    await p.mouse.up(); cx = pts[pts.length - 1][0]; cy = pts[pts.length - 1][1];
    await hold(0.2);
    await tap(btn(/Confirm Sign-Off/), 0.3); await hold(0.2);
    await tap(btn(/^Confirm$/), 0.25); await hold(0.4);
    await tap(btn(/^Save Manifest/), 0.3); await hold(0.2);
    await tap(btn(/Yes, Save Manifest/), 0.25); await hold(0.8); // ready to check out
    await tap(p.locator('button').filter({ visible: true }).first(), 0.35); await hold(0.6); // back to Jobs
  } else if (FLOW === 'gemis-hero') {
    const nav = (name) => p.locator('#nav').getByRole(/^(Solutions|Products)$/.test(name) ? 'button' : 'link', { name: new RegExp('^' + name) }).filter({ visible: true }).first();
    const type = async (text, vs) => { for (const ch of text) { await p.keyboard.type(ch); await p.waitForTimeout((vs * K * 1000) / text.length); } };
    await hold(1.1);                                             // proposition, proof, two actions
    await glide(720, 600, 0.3); await wheel(1050, 0.9); await hold(0.8);   // nine disciplines
    await wheel(760, 0.8); await hold(0.8);                      // how GEMIS works, four stages
    await tap(nav('Solutions'), 0.4); await hold(0.45);
    await tap(nav('Custom software development'), 0.35); await hold(1.0);
    await glide(720, 600, 0.25); await wheel(700, 0.7); await hold(0.7);
    await tap(nav('Case Studies'), 0.45); await hold(1.0);
    await tap(nav('Our Story'), 0.4); await hold(0.9);
    await tap(nav('Contact'), 0.4); await hold(0.6);
    const field = (id) => p.locator('#' + id);
    await reveal(field('d-name')); await wheel(160, 0.3); await hold(0.3);
    await tap(field('d-name'), 0.35); await type('Jane Dlamini', 0.6);
    await tap(field('d-email'), 0.3); await type('jane@company', 0.5);
    await tap(field('d-company'), 0.3); await hold(0.7);          // the email is flagged as the visitor leaves it
    await tap(field('d-email'), 0.3); await p.keyboard.press('End'); await type('.co.za', 0.35);
    await tap(field('d-company'), 0.3); await type('Company name', 0.5); await hold(0.2);
    await tap(field('d-goal'), 0.3); await field('d-goal').selectOption('Replace a legacy system'); await hold(0.9);
    await glide(720, 450, 0.25); await wheel(-4000, 0.8); await hold(0.2);
    await tap(nav('Home'), 0.4); await p.waitForLoadState('networkidle'); await hold(1.0);
  } else {
    await hold(0.8);                                            // hero
    await glide(720, 560, 0.25); await wheel(1100, 0.7); await hold(0.6);          // nine disciplines
    const nav = (name) => p.locator('#nav').getByRole(/^(Solutions|Products)$/.test(name) ? 'button' : 'link', { name: new RegExp('^' + name) }).filter({ visible: true }).first();
    await tap(nav('Solutions'), 0.35); await hold(0.35);
    await tap(nav('Custom software development'), 0.3); await hold(0.9);
    await tap(nav('Case Studies'), 0.4); await hold(1.0);
    await tap(nav('Our Story'), 0.35); await hold(0.9);
    await tap(nav('Home'), 0.35); await hold(0.5);
  }

  rec = false; await loop; await p.waitForTimeout(1500);
  fs.writeFileSync(`${OUT}/frames.json`, JSON.stringify(frames));
  console.log('frames', frames.length, 'real s', (frames[frames.length - 1][1] - frames[0][1]).toFixed(1), 'virtual s', ((frames[frames.length - 1][1] - frames[0][1]) / K).toFixed(1));
  await b.close();
})();
