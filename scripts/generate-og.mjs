import path from 'node:path';
import { chromium } from 'playwright-core';

const root = process.cwd();
const font = (file) => `file:///${path.join(root, 'node_modules', file).replace(/\\/g, '/')}`;

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: 'Space Grotesk';
    src: url('${font('@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')}') format('woff2');
    font-weight: 300 700;
  }
  @font-face {
    font-family: 'Inter';
    src: url('${font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')}') format('woff2');
    font-weight: 100 900;
  }
  @font-face {
    font-family: 'JetBrains Mono';
    src: url('${font('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}') format('woff2');
    font-weight: 100 800;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; }
  body {
    background: #000000;
    color: #EEEEEE;
    font-family: 'Inter', sans-serif;
    position: relative;
    overflow: hidden;
  }
  .glow {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 70% at 82% 8%, rgba(118, 171, 174, 0.18), transparent 65%),
      radial-gradient(ellipse 50% 50% at 8% 94%, rgba(34, 40, 49, 0.85), transparent 70%);
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(to right, rgba(238, 238, 238, 0.06) 1px, transparent 1px);
    background-size: 150px 100%;
    mask-image: linear-gradient(to bottom, transparent, #000000 25%, #000000 80%, transparent);
  }
  .frame {
    position: absolute;
    inset: 40px;
    border: 1px solid rgba(238, 238, 238, 0.18);
  }
  .top {
    position: absolute;
    top: 66px;
    left: 76px;
    right: 76px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 16px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #76ABAE;
  }
  .status { display: flex; align-items: center; gap: 10px; }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #76ABAE; }
  .content { position: absolute; left: 76px; right: 76px; bottom: 72px; }
  .place {
    font-family: 'JetBrains Mono', monospace;
    font-size: 16px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #76ABAE;
    margin-bottom: 22px;
  }
  h1 {
    margin: 0 0 18px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 104px;
    font-weight: 600;
    line-height: 0.95;
    letter-spacing: -0.035em;
  }
  .role {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 40px;
    font-weight: 400;
    letter-spacing: -0.02em;
    color: #76ABAE;
    margin-bottom: 34px;
  }
  .stack {
    font-family: 'JetBrains Mono', monospace;
    font-size: 17px;
    letter-spacing: 0.02em;
    color: #EEEEEE;
  }
  .rule { width: 72px; height: 1px; background: #76ABAE; margin-bottom: 26px; }
</style>
</head>
<body>
  <div class="glow"></div>
  <div class="grid"></div>
  <div class="frame"></div>
  <div class="top">
    <span>Portfolio / 2026</span>
    <span class="status"><span class="dot"></span>Available for work</span>
  </div>
  <div class="content">
    <div class="place">Ajman, UAE</div>
    <h1>Saif Gaber</h1>
    <div class="role">Full-Stack Web Developer</div>
    <div class="rule"></div>
    <div class="stack">React · Next.js · Node.js · TypeScript · PostgreSQL · AI</div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(root, 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 });
await browser.close();
console.log('OG image written to public/og-image.jpg');
