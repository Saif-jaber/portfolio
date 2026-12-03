import { preview } from 'vite';
import { chromium } from 'playwright-core';

const server = await preview({ preview: { port: 4180, strictPort: true } });
const base = 'http://localhost:4180';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });

try {
  for (const [w, h, label] of [[1440, 1000, 'desktop'], [390, 844, 'mobile']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    const audit = await page.evaluate(() => {
      const clipped = [];
      const overflowing = [];
      document.querySelectorAll('body *').forEach((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        if (s.display === 'none' || s.visibility === 'hidden' || r.width === 0 || r.height === 0) return;
        const isMask = el.classList.contains('hero-line') || el.classList.contains('w');
        if (!isMask && (s.overflow === 'hidden' || s.overflowY === 'hidden')) {
          if (el.scrollHeight > el.clientHeight + 2 && el.textContent.trim().length > 0) {
            clipped.push({ tag: el.tagName, cls: el.className.toString().slice(0, 40), sh: el.scrollHeight, ch: el.clientHeight });
          }
        }
        if (el.scrollWidth > el.clientWidth + 2 && s.overflowX === 'visible' && el.children.length === 0 && el.textContent.trim()) {
          overflowing.push({ tag: el.tagName, cls: el.className.toString().slice(0, 40), text: el.textContent.trim().slice(0, 40) });
        }
      });
      const nav = document.querySelector('.nav')?.getBoundingClientRect();
      const heroTitle = document.querySelector('.hero-title')?.getBoundingClientRect();
      const stats = document.querySelector('.hero-stats')?.getBoundingClientRect();
      return {
        clipped: clipped.slice(0, 10),
        overflowing: overflowing.slice(0, 10),
        navBottom: Math.round(nav?.bottom ?? 0),
        heroTitleTop: Math.round(heroTitle?.top ?? 0),
        heroStatsBottom: Math.round(stats?.bottom ?? 0),
        pageHeight: document.documentElement.scrollHeight,
        fontSizes: {
          h1: getComputedStyle(document.querySelector('.hero-title')).fontSize,
          sectionTitle: getComputedStyle(document.querySelector('.section-title')).fontSize,
          body: getComputedStyle(document.querySelector('.hero-description')).fontSize
        }
      };
    });
    console.log(`\n=== ${label} ${w}x${h} ===`);
    console.log(JSON.stringify(audit, null, 2));
    await ctx.close();
  }
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
