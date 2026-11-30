#!/usr/bin/env node
'use strict';

/*
 * export.cjs - exports the 9-slide Thai pitch deck to BMA-Ready.pptx and BMA-Ready.pdf.
 *
 * Each slide is a full screenshot (text concealed) used as the slide background.
 * The visible text is then re-created as native, editable PowerPoint text.
 * Each physical line of text is its own text box, so nothing is re-wrapped.
 *
 * Run: node export.cjs   (set NODE_PATH if playwright/pptxgenjs are installed elsewhere)
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');
const PptxGenJS = require('pptxgenjs');

// ---------------------------------------------------------------- configuration
const SLIDE_COUNT = 9;
const VIEWPORT = { width: 1440, height: 810 };
const DEVICE_SCALE = 1.5;
const SETTLE_MS = 350;
const INCH_PER_PX = 13.3333 / 1440;   // CSS px -> inches on a 13.333 x 7.5 in slide
const PT_PER_PX = 72 / 108;           // fontSize (pt) = cssPx * 72 / 108
const SLACK_PX = 4;                   // extra width so PowerPoint never wraps a line
const MIN_BOX_HEIGHT_EM = 1.9;        // generous height so Thai combining marks are not clipped
const OUT_DIR = process.env.EXPORT_DIR ? path.resolve(process.env.EXPORT_DIR) : __dirname;
const PPTX_PATH = path.join(OUT_DIR, 'BMA-Ready.pptx');
const PDF_PATH = path.join(OUT_DIR, 'BMA-Ready.pdf');
const INDEX_URL = pathToFileURL(path.join(__dirname, 'index.html')).href;

// Hyperlinks are exported only for localhost or these hosts (add approved sources here).
const APPROVED_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', 'gov.bangkok.go.th', 'bmaoss.bangkok.go.th']);

// Hides navigation and makes every glyph invisible without touching boxes or backgrounds.
const EXPORT_CSS = `
  [data-chrome], [data-chrome] * { visibility: hidden !important; }
  [data-deck-text], [data-deck-text] * {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
    -webkit-text-stroke-color: transparent !important;
    text-decoration-color: transparent !important;
    text-shadow: none !important;
    transition: none !important;
    animation: none !important;
  }
`;

// ---------------------------------------------------------------- helpers
function safeLink(href) {
  if (!href) return null;
  try {
    const url = new URL(href);
    const okProtocol = url.protocol === 'http:' || url.protocol === 'https:';
    return okProtocol && APPROVED_HOSTS.has(url.hostname) ? url.href : null;
  } catch (_) {
    return null;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function findSoffice() {
  const names = process.platform === 'win32' ? ['soffice.exe'] : ['soffice'];
  const dirs = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  dirs.push('/Applications/LibreOffice.app/Contents/MacOS', '/usr/lib/libreoffice/program');
  for (const dir of dirs) {
    for (const name of names) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  throw new Error('soffice not found in PATH or standard install locations');
}

// Reads "- **พูด** ..." lines from the storyboard; returns an array of notes indexed by slide.
function loadSpeakerNotes() {
  const candidates = [
    path.join(__dirname, 'STORYBOARD.th.md'),
    path.join(__dirname, '..', 'STORYBOARD.th.md'),
  ];
  const file = candidates.find((p) => fs.existsSync(p));
  const notes = new Array(SLIDE_COUNT).fill('');
  if (!file) {
    console.warn('STORYBOARD.th.md not found; speaker notes skipped');
    return notes;
  }

  const blocks = [];
  let current = null;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (/^#{1,6}\s/.test(line)) {
      current = { heading: line, spoken: [], open: false };
      blocks.push(current);
      continue;
    }
    if (!current) continue;
    const m = line.match(/^\s*-\s*\*\*พูด\*\*\s*[:：]?\s*(.*)$/);
    if (m) {
      current.spoken.push(m[1].trim());
      current.open = true;
    } else if (current.open && /^\s{2,}\S/.test(line) && !/^\s*-\s/.test(line)) {
      current.spoken[current.spoken.length - 1] += ' ' + line.trim();
    } else {
      current.open = false;
    }
  }

  let sequential = 0;
  for (const block of blocks.filter((b) => b.spoken.length)) {
    const num = parseInt((block.heading.match(/\d+/) || [])[0], 10);
    let idx = num >= 1 && num <= SLIDE_COUNT && !notes[num - 1] ? num - 1 : sequential;
    while (idx < SLIDE_COUNT && notes[idx]) idx += 1;
    if (idx < SLIDE_COUNT) notes[idx] = block.spoken.join('\n');
    sequential += 1;
  }
  return notes;
}

// ---------------------------------------------------------------- in-page text collection
// Runs inside the browser. Returns one entry per physical line of rendered text.
function collectLines(index) {
  const section = document.querySelectorAll('section[data-slide]')[index];
  const segmenter = new Intl.Segmenter('th', { granularity: 'grapheme' });
  const INVISIBLE = /^[\u200b-\u200d\u2060\ufeff]+$/;
  const lines = [];

  const parseColor = (value) => {
    const n = (value.match(/[\d.]+/g) || []).map(Number);
    if (n.length < 3) return null;
    return { rgb: n.slice(0, 3), alpha: n.length > 3 ? n[3] : 1 };
  };
  const hex = (rgb) => rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();

  // Computed style for text inside `el`, or null when it is not visibly painted.
  function styleFor(el) {
    let opacity = 1;
    for (let n = el; n; n = n.parentElement) {   // includes the section's own opacity
      const c = getComputedStyle(n);
      if (c.display === 'none') return null;
      opacity *= parseFloat(c.opacity);
    }
    const cs = getComputedStyle(el);
    if (cs.visibility !== 'visible' || opacity <= 0) return null;

    let color = parseColor(cs.webkitTextFillColor);
    if (!color || color.alpha === 0) color = parseColor(cs.color);   // gradient/clip text falls back to color
    if (!color) return null;
    const alpha = color.alpha * opacity;
    if (alpha < 0.01) return null;

    const anchor = el.closest('a[href]');
    return {
      fontSize: parseFloat(cs.fontSize),
      bold: parseInt(cs.fontWeight, 10) >= 600 || cs.fontWeight === 'bold',
      italic: cs.fontStyle === 'italic' || cs.fontStyle === 'oblique',
      color: hex(color.rgb),
      alpha: Math.round(alpha * 1000) / 1000,
      link: anchor ? anchor.href : null,
      transform: cs.textTransform,
      preserve: /^(pre|pre-wrap|break-spaces)$/.test(cs.whiteSpace),
    };
  }

  const leaves = [...section.querySelectorAll('[data-deck-text]')].filter(
    (el) => !el.querySelector('[data-deck-text]') && !el.closest('[data-chrome]')
  );

  for (const leaf of leaves) {
    const segments = [];
    const walker = document.createTreeWalker(leaf, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const style = styleFor(node.parentElement);
      if (!style) continue;
      for (const { segment, index: start } of segmenter.segment(node.data)) {
        if (INVISIBLE.test(segment)) continue;
        const range = document.createRange();
        range.setStart(node, start);
        range.setEnd(node, start + segment.length);
        const r = range.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;   // collapsed whitespace or no box
        if (r.right < 0 || r.left > innerWidth || r.bottom < 0 || r.top > innerHeight) continue;

        let text = segment.replace(/[\u200b-\u200d\u2060\ufeff]/g, '');
        if (/^\s+$/.test(text)) text = style.preserve ? text.replace(/\n/g, ' ') : ' ';
        if (style.transform === 'uppercase') text = text.toUpperCase();
        if (style.transform === 'lowercase') text = text.toLowerCase();
        const fontFace = /[\u0e00-\u0e7f]/u.test(text) ? 'Kanit' : 'Inter';
        segments.push({ text, style: { ...style, fontFace }, rect: { l: r.left, t: r.top, r: r.right, b: r.bottom } });
      }
    }

    // Group consecutive segments sharing the same physical y position into real wrapped lines.
    const groups = [];
    for (const seg of segments) {
      const cy = (seg.rect.t + seg.rect.b) / 2;
      const h = seg.rect.b - seg.rect.t;
      const last = groups[groups.length - 1];
      if (last && Math.abs(cy - last.cy) <= 0.3 * Math.min(h, last.h)) last.segs.push(seg);
      else groups.push({ cy, h, segs: [seg] });
    }

    for (const group of groups) {
      const segs = group.segs;
      while (segs.length && /^\s+$/.test(segs[0].text)) segs.shift();
      while (segs.length && /^\s+$/.test(segs[segs.length - 1].text)) segs.pop();
      if (!segs.length) continue;

      const runs = [];
      for (const seg of segs) {
        const s = seg.style;
        const prev = runs[runs.length - 1];
        const same = prev && ['fontFace', 'fontSize', 'bold', 'italic', 'color', 'alpha', 'link'].every((k) => prev[k] === s[k]);
        if (same) prev.text += seg.text;
        else runs.push({ text: seg.text, fontFace: s.fontFace, fontSize: s.fontSize, bold: s.bold, italic: s.italic, color: s.color, alpha: s.alpha, link: s.link });
      }
      lines.push({
        x: Math.min(...segs.map((s) => s.rect.l)),
        y: Math.min(...segs.map((s) => s.rect.t)),
        right: Math.max(...segs.map((s) => s.rect.r)),
        bottom: Math.max(...segs.map((s) => s.rect.b)),
        runs,
      });
    }
  }
  return lines;
}

// ---------------------------------------------------------------- pptx construction
function addLine(slide, line) {
  const maxPx = Math.max(...line.runs.map((r) => r.fontSize));
  const boxHeightPx = Math.max(line.bottom - line.y, maxPx * MIN_BOX_HEIGHT_EM);
  const centerPx = (line.y + line.bottom) / 2;

  const runs = line.runs.map((r) => {
    const options = {
      fontFace: r.fontFace,
      fontSize: Math.round(r.fontSize * PT_PER_PX * 100) / 100,
      bold: r.bold,
      italic: r.italic,
      color: r.color,
      lang: 'th-TH',
    };
    if (r.alpha < 1) options.transparency = Math.round((1 - r.alpha) * 100);
    const link = safeLink(r.link);
    if (link) options.hyperlink = { url: link };
    return { text: r.text, options };
  });

  slide.addText(runs, {
    x: line.x * INCH_PER_PX,
    y: (centerPx - boxHeightPx / 2) * INCH_PER_PX,
    w: (line.right - line.x + SLACK_PX) * INCH_PER_PX,
    h: boxHeightPx * INCH_PER_PX,
    margin: 0,
    align: 'left',
    valign: 'middle',
    wrap: false,
    fit: 'none',
    paraSpaceBefore: 0,
    paraSpaceAfter: 0,
  });
}

// ---------------------------------------------------------------- validation
function validatePptx(file) {
  const buf = fs.readFileSync(file);
  if (buf.length < 1000 || buf.toString('latin1', 0, 2) !== 'PK') throw new Error('PPTX is not a valid zip');
  const slides = new Set(buf.toString('latin1').match(/ppt\/slides\/slide\d+\.xml/g) || []);
  if (slides.size !== SLIDE_COUNT) throw new Error(`PPTX has ${slides.size} slides, expected ${SLIDE_COUNT}`);
}

function validatePdf(file) {
  const buf = fs.readFileSync(file);
  if (buf.length < 1000 || buf.toString('latin1', 0, 5) !== '%PDF-') throw new Error('PDF is not valid');
  const pages = (buf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
  if (pages !== SLIDE_COUNT) throw new Error(`PDF has ${pages} pages, expected ${SLIDE_COUNT}`);
}

// ---------------------------------------------------------------- main
async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bma-frames-'));
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bma-soffice-'));
  const notes = loadSpeakerNotes();
  const pptx = new PptxGenJS();
  pptx.theme = { headFontFace: 'Kanit', bodyFontFace: 'Kanit', lang: 'th-TH' };
  pptx.layout = 'LAYOUT_WIDE';   // 13.333 x 7.5 in (16:9)
  pptx.author = 'BMA-Ready Team';
  pptx.company = 'BMA-Ready';
  pptx.subject = 'BMA-Ready: ผู้ช่วยเตรียมความพร้อมสำหรับบริการของกรุงเทพมหานคร';
  pptx.title = 'BMA-Ready Pitch Deck';

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--allow-file-access-from-files', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  });

  try {
    const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: DEVICE_SCALE });
    await page.goto(INDEX_URL, { waitUntil: 'load' });
    await page.waitForFunction(() => typeof window.goToSlide === 'function');

    await page.evaluate(() => window.deckSceneReady);
    // A submitted deck cannot open a service on the presenter's laptop.
    // Remove the local control before measuring the remaining text.
    await page.evaluate(() => {
      for (const link of document.querySelectorAll('[data-slide] a[href]')) {
        if (['localhost', '127.0.0.1', '[::1]'].includes(link.hostname)) link.remove();
      }
    });
    const total = await page.evaluate(() => document.querySelectorAll('section[data-slide]').length);
    if (total !== SLIDE_COUNT) throw new Error(`Found ${total} sections, expected ${SLIDE_COUNT}`);

    for (let i = 0; i < SLIDE_COUNT; i += 1) {
      await page.evaluate((n) => window.goToSlide(n, true), i);
      await sleep(SETTLE_MS);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((img) => (img.decode ? img.decode().catch(() => {}) : null)));
      });

      // Read text and colours first, then conceal text and capture.
      const lines = await page.evaluate(collectLines, i);

      const style = await page.addStyleTag({ content: EXPORT_CSS });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const frame = path.join(framesDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
      await page.screenshot({ path: frame, type: 'png' });
      await style.evaluate((el) => el.remove());

      const slide = pptx.addSlide();
      slide.background = { path: frame };
      lines.forEach((line) => addLine(slide, line));
      if (notes[i]) slide.addNotes(notes[i]);
      console.log(`slide ${i + 1}: ${lines.length} text lines`);
    }
  } finally {
    await browser.close();
  }

  await pptx.writeFile({ fileName: PPTX_PATH });

  const officeEnv = { ...process.env };
  if (process.platform !== 'win32') {
    const config = path.join(profileDir, 'fonts.conf');
    const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    const bundledFonts = escapeXml(path.join(__dirname, 'assets', 'fonts'));
    const inherited = officeEnv.FONTCONFIG_FILE || '/etc/fonts/fonts.conf';
    fs.writeFileSync(config, '<?xml version="1.0"?><fontconfig><include ignore_missing="yes">' + escapeXml(inherited) + '</include><dir>' + bundledFonts + '</dir><dir>/System/Library/Fonts/Supplemental</dir><dir>/System/Library/Fonts</dir><dir>/Library/Fonts</dir><dir prefix="xdg">fonts</dir><cachedir prefix="xdg">fontconfig</cachedir></fontconfig>');
    officeEnv.FONTCONFIG_FILE = config;
  }
  execFileSync(
    findSoffice(),
    [
      '--headless',
      `-env:UserInstallation=${pathToFileURL(profileDir).href}`,
      '--convert-to', 'pdf',
      '--outdir', OUT_DIR,
      PPTX_PATH,
    ],
    { stdio: 'inherit', timeout: 180000, env: officeEnv }
  );

  validatePptx(PPTX_PATH);
  validatePdf(PDF_PATH);

  // Only reached on success; frames are kept for inspection when anything above fails.
  fs.rmSync(framesDir, { recursive: true, force: true });
  fs.rmSync(profileDir, { recursive: true, force: true });
  console.log(`OK\n  ${PPTX_PATH}\n  ${PDF_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});