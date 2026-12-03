import { preview } from 'vite';
import { chromium } from 'playwright-core';

const server = await preview({ preview: { port: 4181, strictPort: true } });
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const base = 'http://localhost:4181';
const browser = await chromium.launch({ executablePath: chrome, headless: true });

const results = [];
function log(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' | ' + detail : ''}`);
}

async function inspect(width, height, path, label) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push(err.message));

  const res = await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);

  const data = await page.evaluate(() => {
    const doc = document.documentElement;
    const h1 = document.querySelector('h1');
    const body = getComputedStyle(document.body);
    return {
      title: document.title,
      h1: h1?.textContent?.replace(/\s+/g, ' ').trim(),
      overflow: doc.scrollWidth - window.innerWidth,
      bodyBg: body.backgroundColor,
      bodyColor: body.color,
      heroVisible: (() => {
        const el = document.querySelector('.hero-title');
        if (!el) return null;
        const s = getComputedStyle(el);
        return { opacity: s.opacity, height: el.getBoundingClientRect().height };
      })(),
      heroClip: (() => {
        const el = document.querySelector('.hero-title');
        return el ? el.scrollWidth - el.clientWidth : 0;
      })(),
      sections: [...document.querySelectorAll('section')].map((s) => s.id || s.className.split(' ')[0]),
      links: [...document.querySelectorAll('a[href^="mailto"]')].length,
      downloads: document.querySelectorAll('a[download]').length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      mainNav: !!document.querySelector('nav'),
      fonts: {
        display: getComputedStyle(document.querySelector('h1') || document.body).fontFamily,
        loaded: document.fonts.check('16px "Space Grotesk Variable"') && document.fonts.check('16px "Inter Variable"')
      },
    };
  });

  log(`${label} HTTP 200`, res?.status() === 200, String(res?.status()));
  log(`${label} no horizontal overflow`, data.overflow <= 1, `overflow ${data.overflow}px`);
  log(`${label} h1 present`, !!data.h1, data.h1 || 'missing');
  log(`${label} no console errors`, errors.length === 0, errors.join(' | '));
  log(`${label} palette`, data.bodyBg === 'rgb(0, 0, 0)' && data.bodyColor === 'rgb(238, 238, 238)', `${data.bodyBg} / ${data.bodyColor}`);
  log(`${label} self-hosted fonts loaded`, data.fonts.loaded, data.fonts.display.split(',')[0]);
  if (data.heroVisible) {
    log(`${label} hero title visible`, data.heroVisible.opacity === '1' && data.heroVisible.height > 0, JSON.stringify(data.heroVisible));
  }
  if (label.startsWith('home')) {
    log(`${label} sections`, ['hero', 'work', 'about'].every((s) => data.sections.includes(s)), data.sections.join(','));
    log(`${label} contact available, resume hidden`, data.links > 0 && data.downloads === 0, `mailto:${data.links} downloads:${data.downloads}`);
    log(`${label} hero title not clipped`, data.heroClip <= 1, `clip ${data.heroClip}px`);
  }
  if (label === 'home-1440') log('canonical set for home', data.canonical === `${base}/`, String(data.canonical));
  if (label === 'cortex-1440') log('canonical set for case study', data.canonical === `${base}/work/cortex`, String(data.canonical));
  if (label === '404-1440') log('no canonical on 404', data.canonical === null, String(data.canonical));

  await page.screenshot({ path: `C:/Users/vlctus/AppData/Local/Temp/opencode/${label}.png`, fullPage: false });
  await context.close();
  return data;
}

await inspect(1440, 1000, '/', 'home-1440');
await inspect(1024, 768, '/', 'home-1024');
await inspect(768, 900, '/', 'home-768');
await inspect(390, 844, '/', 'home-390');
await inspect(375, 812, '/', 'home-375');
await inspect(320, 700, '/', 'home-320');
await inspect(1440, 1000, '/work/cortex', 'cortex-1440');
await inspect(390, 844, '/work/cortex', 'cortex-390');
await inspect(1440, 1000, '/work/gradex', 'gradex-1440');
await inspect(1440, 1000, '/does-not-exist', '404-1440');

// Deep link refresh already covered by direct goto above.

// Navigation: open mobile menu, Escape closes
{
  const context = await browser.newContext({ viewport: { width: 375, height: 667 } });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  const mobileHero = await page.evaluate(() => {
    const cta = document.querySelector('.hero-cta .btn');
    const r = cta.getBoundingClientRect();
    return {
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
      viewport: window.innerHeight,
      visible: r.top >= 0 && r.bottom <= window.innerHeight
    };
  });
  log('mobile hero primary CTA above fold', mobileHero.visible, JSON.stringify(mobileHero));

  const mobileCards = await page.evaluate(() => {
    const arrow = document.querySelector('.work-item-arrow');
    const content = document.querySelector('.work-item-content');
    const actions = [...document.querySelectorAll('.work-item-action')];
    return {
      arrowHidden: getComputedStyle(arrow).display === 'none',
      contentWidth: Math.round(content.getBoundingClientRect().width),
      actionWidths: actions.map((a) => Math.round(a.getBoundingClientRect().width)),
      actionHeights: actions.map((a) => Math.round(a.getBoundingClientRect().height))
    };
  });
  log(
    'mobile work cards prioritize content',
    mobileCards.arrowHidden &&
      mobileCards.actionWidths.every((w) => Math.abs(w - mobileCards.contentWidth) < 2) &&
      mobileCards.actionHeights.every((h) => h >= 44),
    JSON.stringify(mobileCards)
  );

  const closedMenu = await page.evaluate(() => getComputedStyle(document.querySelector('.nav-menu')).visibility);
  log('mobile menu hidden when closed', closedMenu === 'hidden', closedMenu);
  await page.click('.nav-menu-btn');
  await page.waitForTimeout(550);
  const open = await page.evaluate(() => {
    const menu = document.querySelector('.nav-menu');
    const r = menu.getBoundingClientRect();
    return {
      expanded: document.querySelector('.nav-menu-btn')?.getAttribute('aria-expanded'),
      visible: getComputedStyle(menu).transform,
      rect: { top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) },
      viewport: { width: window.innerWidth, height: window.innerHeight },
      locked: document.documentElement.style.overflow
    };
  });
  log(
    'mobile menu covers viewport',
    open.rect.top === 0 && open.rect.width === open.viewport.width && open.rect.height >= open.viewport.height,
    JSON.stringify(open.rect)
  );
  log('mobile menu locks scroll', open.locked === 'hidden', open.locked);
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  const trapped = await page.evaluate(() => document.activeElement?.className ?? '');
  log('menu focus stays inside navigation', String(trapped).includes('nav-cta'), String(trapped));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(550);
  const closed = await page.evaluate(() => ({
    expanded: document.querySelector('.nav-menu-btn')?.getAttribute('aria-expanded'),
    visibility: getComputedStyle(document.querySelector('.nav-menu')).visibility,
    focused: document.activeElement?.classList.contains('nav-menu-btn')
  }));
  log('mobile menu opens', open.expanded === 'true', JSON.stringify(open));
  log('mobile menu closes on Escape', closed.expanded === 'false' && closed.visibility === 'hidden', JSON.stringify(closed));
  log('focus returns to menu button', closed.focused === true, String(closed.focused));

  await page.click('.nav-menu-btn');
  await page.waitForTimeout(550);
  await page.locator('.nav-link').first().click();
  await page.waitForTimeout(2200);
  const navScrolled = await page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    menuVisible: getComputedStyle(document.querySelector('.nav-menu')).visibility,
    current: document.querySelector('.nav-link[aria-current="location"] .nav-link-text')?.textContent,
    focused: document.activeElement?.tagName,
    heading: document.activeElement?.textContent?.trim(),
    smallTargets: [...document.querySelectorAll('.nav-logo, .nav-menu-btn, .nav-cta, .nav-link, .work-item-action, .footer-copy-email, .footer-link, .skip-link')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.height < 44 || r.width < 44);
      }).length
  }));
  log(
    'mobile menu link scrolls to section',
    navScrolled.scrollY > 300 && navScrolled.menuVisible === 'hidden',
    JSON.stringify(navScrolled)
  );
  log('nav highlights current section', navScrolled.current === 'Work', navScrolled.current ?? 'none');
  log(
    'section link moves focus to heading',
    navScrolled.focused === 'H2' && navScrolled.heading === 'Featured Projects',
    JSON.stringify({ focused: navScrolled.focused, heading: navScrolled.heading })
  );
  log('touch targets at least 44px', navScrolled.smallTargets === 0, `${navScrolled.smallTargets} under 44px`);
  await context.close();
}

// Navigation: short landscape menu stays reachable and scrolls
{
  const context = await browser.newContext({ viewport: { width: 667, height: 375 } });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.click('.nav-menu-btn');
  await page.waitForTimeout(550);
  const landscape = await page.evaluate(() => {
    const menu = document.querySelector('.nav-menu');
    const first = document.querySelector('.nav-link').getBoundingClientRect();
    const last = [...document.querySelectorAll('.nav-link')].at(-1).getBoundingClientRect();
    return {
      firstTop: Math.round(first.top),
      firstHeight: Math.round(first.height),
      lastBottom: Math.round(last.bottom),
      lastHeight: Math.round(last.height),
      overflowY: getComputedStyle(menu).overflowY,
      scrollable: menu.scrollHeight > menu.clientHeight + 1,
      viewport: window.innerHeight
    };
  });
  log(
    'landscape menu keeps links reachable',
    landscape.firstTop >= 0 &&
      landscape.firstTop < landscape.viewport &&
      landscape.firstHeight >= 44 &&
      landscape.lastHeight >= 44 &&
      landscape.overflowY === 'auto' &&
      (landscape.scrollable || landscape.lastBottom <= landscape.viewport),
    JSON.stringify(landscape)
  );
  await context.close();
}

// Mobile case study: primary action is full width and easy to tap
{
  const context = await browser.newContext({ viewport: { width: 375, height: 667 } });
  const page = await context.newPage();
  await page.goto(base + '/work/cortex', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const mobileCase = await page.evaluate(() => {
    const cta = document.querySelector('.case-actions .btn').getBoundingClientRect();
    const back = document.querySelector('.case-back').getBoundingClientRect();
    return {
      ctaWidth: Math.round(cta.width),
      ctaHeight: Math.round(cta.height),
      backHeight: Math.round(back.height),
      available: window.innerWidth - 40
    };
  });
  log(
    'mobile case CTA fills the content width',
    mobileCase.ctaWidth >= mobileCase.available - 2 &&
      mobileCase.ctaHeight >= 48 &&
      mobileCase.backHeight >= 44,
    JSON.stringify(mobileCase)
  );
  await context.close();
}

// Reduced motion: content visible
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const data = await page.evaluate(() => {
    const title = document.querySelector('.hero-title');
    const work = document.querySelector('.work-item');
    return {
      titleOpacity: title ? getComputedStyle(title).opacity : 'missing',
      workOpacity: work ? getComputedStyle(work).opacity : 'missing'
    };
  });
  log('reduced motion content visible', data.titleOpacity === '1' && data.workOpacity === '1', JSON.stringify(data));
  await context.close();
}

// Keyboard focus: skip link becomes visible on Tab
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  await page.waitForTimeout(350);
  const skipTop = await page.evaluate(() => document.querySelector('.skip-link')?.getBoundingClientRect().top);
  log('skip link reachable', typeof skipTop === 'number' && skipTop >= 0, String(skipTop));
  await context.close();
}

// Scroll reveals actually render (guards against stuck opacity:0 animations)
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  for (let i = 0; i < 14; i++) {
    await page.mouse.wheel(0, 420);
    await page.waitForTimeout(220);
  }
  await page.waitForTimeout(1500);
  const revealed = await page.evaluate(() => ({
    items: [...document.querySelectorAll('.work-item')].map((e) => getComputedStyle(e).opacity),
    about: [...document.querySelectorAll('.about-text, .path-item, .capability-group')].map((e) => getComputedStyle(e).opacity)
  }));
  log(
    'scroll reveals render',
    [...revealed.items, ...revealed.about].every((o) => o === '1'),
    JSON.stringify(revealed)
  );
  await context.close();
}

// Case study sidebar sticks while reading
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(base + '/work/cortex', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const before = await page.evaluate(() => ({
    top: document.querySelector('.case-sidebar').getBoundingClientRect().top,
    scrollY: window.scrollY
  }));
  const cta = await page.evaluate(() => {
    const el = document.querySelector('.case-actions .btn-primary');
    const rect = el?.getBoundingClientRect();
    return {
      href: el?.getAttribute('href'),
      visible: rect ? rect.top >= 0 && rect.bottom <= window.innerHeight : false
    };
  });
  log('case study has immediate live CTA', cta.href?.startsWith('https://') && cta.visible, JSON.stringify(cta));
  await page.mouse.wheel(0, 950);
  await page.waitForTimeout(1400);
  const after = await page.evaluate(() => ({
    top: document.querySelector('.case-sidebar').getBoundingClientRect().top,
    scrollY: window.scrollY
  }));
  log(
    'case sidebar sticks while scrolling',
    after.scrollY > 400 && Math.abs(after.top - 104) < 24,
    JSON.stringify({ before, after })
  );
  await context.close();
}

// Case study back link returns to the work section
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(base + '/work/cortex', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.click('.case-back');
  await page.waitForTimeout(2200);
  const back = await page.evaluate(() => ({
    path: location.pathname,
    scrollY: Math.round(window.scrollY),
    workTop: Math.round(document.querySelector('#work').getBoundingClientRect().top),
    focused: document.activeElement?.tagName,
    heading: document.activeElement?.textContent?.trim()
  }));
  log(
    'case back link returns to work',
    back.path === '/' && back.scrollY > 300 && Math.abs(back.workTop) < 140 &&
      back.focused === 'H2' && back.heading === 'Featured Projects',
    JSON.stringify(back)
  );
  await context.close();
}

// Project cards: direct live links work without opening the case study
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const links = await page.evaluate(() => ({
    cards: [...document.querySelectorAll('.work-item')].map((card) => ({
      name: card.querySelector('.work-item-link')?.textContent?.trim(),
      live: card.querySelector('.work-item-action-primary')?.getAttribute('href'),
      detail: card.querySelector('.work-item-link')?.getAttribute('href'),
      detailAction: card.querySelector('.work-item-action[aria-label*="case study"]')?.getAttribute('href') ?? null,
      arrow: card.querySelector('.work-item-arrow')?.getAttribute('href') ?? null,
      repo: card.querySelector('.work-item-action[aria-label*="source code"]')?.getAttribute('href') ?? null
    })),
    placeholders: document.querySelectorAll('a[href="#"], a[href=""]').length,
    nested: document.querySelectorAll('a a').length
  }));
  log(
    'every project card has live + case study links',
    links.cards.length === 4 && links.cards.every((c) => c.live?.startsWith('https://') && c.detail?.startsWith('/work/') && c.detailAction === c.detail && c.arrow === c.detail),
    JSON.stringify(links.cards)
  );
  log('no placeholder or nested links', links.placeholders === 0 && links.nested === 0, `placeholder:${links.placeholders} nested:${links.nested}`);
  const liveHref = links.cards[0].live;
  const popupPromise = page.waitForEvent('popup');
  await page.click('.work-item-action-primary');
  const popup = await popupPromise;
  await page.waitForTimeout(500);
  const staysOnHome = page.url() === `${base}/`;
  const opensLiveUrl = popup.url().startsWith('https://cortex-hazel.vercel.app');
  log('live link opens external site without leaving home', staysOnHome && opensLiveUrl, `home:${staysOnHome} live:${liveHref} popup:${popup.url()}`);
  await popup.close();
  await page.click('.work-item-arrow');
  await page.waitForTimeout(700);
  const arrow = await page.evaluate(() => ({
    path: location.pathname,
    scrollY: Math.round(scrollY),
    focused: document.activeElement?.tagName,
    heading: document.activeElement?.textContent?.trim()
  }));
  log(
    'card arrow opens project details at top',
    arrow.path === '/work/cortex' && arrow.scrollY <= 1 && arrow.focused === 'H1' && arrow.heading === 'Cortex',
    JSON.stringify(arrow)
  );
  await context.close();
}

// Project title opens the case study at the very top
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.locator('.work-item').nth(1).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const before = await page.evaluate(() => Math.round(scrollY));
  await page.locator('.work-item-link').nth(1).click();
  await page.waitForTimeout(700);
  const title = await page.evaluate(() => ({
    path: location.pathname,
    scrollY: Math.round(scrollY),
    focused: document.activeElement?.tagName,
    heading: document.activeElement?.textContent?.trim()
  }));
  log(
    'project title opens case study at top',
    before > 0 && title.path === '/work/logiccv' && title.scrollY <= 1 && title.focused === 'H1' && title.heading === 'LogicCV',
    JSON.stringify({ before, ...title })
  );
  await context.close();
}

// Accessibility scan
async function runAxe(width, height, path, label) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  const scan = await page.evaluate(async () => {
    const res = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] }
    });
    return res.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id} (${v.nodes.length})`);
  });
  log(`axe ${label} no serious violations`, scan.length === 0, scan.join(', ') || 'clean');
  await context.close();
}

await runAxe(1440, 1000, '/', 'home-1440');
await runAxe(390, 844, '/', 'home-390');
await runAxe(1440, 1000, '/work/cortex', 'cortex-1440');

// Resume download is served
{
  const res = await fetch(`${base}/Saif_Gaber_Resume.pdf`);
  const buf = await res.arrayBuffer();
  const head = new TextDecoder().decode(new Uint8Array(buf.slice(0, 4)));
  log('resume pdf served', res.status === 200 && head === '%PDF', `${res.status}, ${buf.byteLength} bytes, ${head}`);
}

// Favicon is served with the current palette
{
  const res = await fetch(`${base}/favicon-2026.svg`);
  const text = await res.text();
  log('favicon served with current palette', res.status === 200 && text.includes('#76ABAE') && text.includes('#000000'), `${res.status}, ${text.length} bytes`);
}

// Robots file is served
{
  const res = await fetch(`${base}/robots.txt`);
  const text = await res.text();
  log('robots.txt served', res.status === 200 && text.includes('Allow: /'), `${res.status}, ${text.trim().split('\n').length} lines`);
}

await browser.close();
await new Promise((resolve) => server.httpServer.close(resolve));

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) process.exit(1);
