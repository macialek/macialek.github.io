// Browser regression test for the language redirect and the consent dialog.
// Usage: NODE_PATH=<dir>/node_modules node browser_test.js <base-url>
const { chromium } = require('playwright');

const B = (process.argv[2] || '').replace(/\/$/, '');
if (!B) { console.error('usage: browser_test.js <base-url>'); process.exit(2); }

// The site's bot regex matches "HeadlessChrome", so tests must look like a normal browser.
const CHROME_UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const GOOGLEBOT_UA = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
const SETTLE = 700; // only used to assert that NO redirect happens
const sleep = ms => new Promise(r => setTimeout(r, ms));
const path = p => new URL(p.url()).pathname;

async function newContext(browser, opts) {
  const c = await browser.newContext(Object.assign({ userAgent: CHROME_UA }, opts));
  c.google = [];
  // Tests must never send real analytics hits: abort and record every Google request.
  await c.route(/googletagmanager\.com|google-analytics\.com/, r => { c.google.push(r.request().url()); r.abort(); });
  return c;
}

// Poll until fn() returns a truthy value (expect-style); returns the last value.
async function poll(fn, timeout = 5000) {
  const end = Date.now() + timeout;
  let v = await fn();
  while (!v && Date.now() < end) { await sleep(50); v = await fn(); }
  return v;
}

const results = [];
const cases = [];
function test(name, fn) { cases.push([name, fn]); }

// Opens url and returns the final pathname. If expected differs from url's path,
// waits for that redirect; otherwise settles briefly to prove nothing redirects.
async function landing(browser, locale, url, expected, extra) {
  const c = await newContext(browser, Object.assign({ locale }, extra || {}));
  try {
    const p = await c.newPage();
    await p.goto(B + url);
    if (expected !== url) {
      await p.waitForURL(u => u.pathname === expected, { timeout: 5000 }).catch(() => {});
    } else {
      await sleep(SETTLE);
    }
    return path(p);
  } finally { await c.close(); }
}

function landingCase(name, locale, url, expected, extra) {
  test(name, async browser => {
    const got = await landing(browser, locale, url, expected, extra);
    return [got === expected, `${locale} ${url} -> ${got}`];
  });
}

landingCase('polish browser stays on /', 'pl-PL', '/', '/');
landingCase('english browser is sent to /en/', 'en-US', '/', '/en/');
landingCase('other language (de) is sent to /en/', 'de-DE', '/', '/en/');
landingCase('english browser stays on /en/', 'en-US', '/en/', '/en/');
landingCase('404 page is not redirected', 'en-US', '/404.html', '/404.html');

test('feed.xml opens without navigation error', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    let err = null, status = null;
    try { const r = await p.goto(B + '/feed.xml'); status = r && r.status(); } catch (e) { err = e.message.split('\n')[0]; }
    await sleep(SETTLE);
    return [!err && status === 200 && path(p) === '/feed.xml', `status=${status} path=${path(p)} err=${err}`];
  } finally { await c.close(); }
});

test('switcher choice is remembered', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/');
    await p.waitForURL(u => u.pathname === '/en/', { timeout: 5000 }).catch(() => {});
    const s1 = path(p);
    await p.click('a[data-lang-switch="pl"]');
    await p.waitForURL(u => u.pathname === '/', { timeout: 5000 }).catch(() => {});
    const s2 = path(p);
    await sleep(SETTLE);
    const s2b = path(p); // must not bounce back to /en/
    const p2 = await c.newPage(); await p2.goto(B + '/en/'); await sleep(SETTLE);
    const s3 = path(p2);
    const p3 = await c.newPage(); await p3.goto(B + '/'); await sleep(SETTLE);
    const s4 = path(p3);
    return [s1 === '/en/' && s2 === '/' && s2b === '/' && s3 === '/' && s4 === '/', [s1, s2, s2b, s3, s4].join(' > ')];
  } finally { await c.close(); }
});

test('googlebot is not redirected', async browser => {
  const got = await landing(browser, 'en-US', '/', '/', { userAgent: GOOGLEBOT_UA });
  return [got === '/', `googlebot / -> ${got}`];
});

// --- language suggestion bar ---
const barVisible = p => p.isVisible('.lang-bar');
async function barInfo(p) {
  return p.evaluate(() => {
    const b = document.querySelector('.lang-bar');
    if (!b) return null;
    const a = b.querySelector('a');
    return { lang: b.getAttribute('lang'), text: b.querySelector('.lang-bar-text').textContent.trim(),
      link: a.textContent.trim(), href: a.getAttribute('href'), switch: a.getAttribute('data-lang-switch') };
  });
}
// Opens url, lets the head script run, returns {path, visible, info}.
async function openBar(browser, locale, url, extra) {
  const c = await newContext(browser, Object.assign({ locale }, extra || {}));
  try {
    const p = await c.newPage();
    await p.goto(B + url);
    await sleep(SETTLE);
    return { path: path(p), visible: await barVisible(p), info: await barInfo(p) };
  } finally { await c.close(); }
}

test('polish browser on /en/about/ stays and sees the Polish bar linking to /about/', async browser => {
  const r = await openBar(browser, 'pl-PL', '/en/about/');
  const i = r.info || {};
  return [r.path === '/en/about/' && r.visible && i.lang === 'pl' && i.text === 'Ta strona jest dostępna także po polsku.' && i.link === 'Czytaj po polsku' && i.href === '/about/' && i.switch === 'pl',
    `path=${r.path} visible=${r.visible} ${JSON.stringify(i)}`];
});

test('english browser on /about/ stays and sees the English bar linking to /en/about/', async browser => {
  const r = await openBar(browser, 'en-US', '/about/');
  const i = r.info || {};
  return [r.path === '/about/' && r.visible && i.lang === 'en' && i.text === 'This page is also available in English.' && i.link === 'Read in English' && i.href === '/en/about/' && i.switch === 'en',
    `path=${r.path} visible=${r.visible} ${JSON.stringify(i)}`];
});

test('no bar when the browser language matches the page', async browser => {
  const a = await openBar(browser, 'pl-PL', '/about/');
  const b = await openBar(browser, 'en-US', '/en/about/');
  return [!a.visible && !b.visible, `pl-PL /about/ visible=${a.visible}; en-US /en/about/ visible=${b.visible}`];
});

test('no bar for crawlers', async browser => {
  const r = await openBar(browser, 'en-US', '/about/', { userAgent: GOOGLEBOT_UA });
  return [!r.visible && r.path === '/about/', `googlebot /about/ visible=${r.visible} path=${r.path}`];
});

test('no bar on home pages, 404 or pages without a translation', async browser => {
  const out = [];
  for (const [loc, u] of [['en-US', '/404.html'], ['pl-PL', '/en/'], ['en-US', '/']]) {
    const c = await newContext(browser, { locale: loc });
    try {
      const p = await c.newPage();
      await p.goto(B + u, { referer: B + '/' }); // same-origin referrer: home pages do not redirect
      await sleep(SETTLE);
      out.push(`${loc} ${u} bars=${await p.locator('.lang-bar').count()} visible=${await barVisible(p)}`);
    } finally { await c.close(); }
  }
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/', { referer: B + '/en/' }); await sleep(SETTLE);
    out.push(`en-US / bars=${await p.locator('.lang-bar').count()} visible=${await barVisible(p)}`);
  } finally { await c.close(); }
  return [out.every(x => /bars=0 visible=false/.test(x)), out.join('; ')];
});

test('closing the bar hides it for good and leaves the language choice alone', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/about/'); await sleep(SETTLE);
    const before = await barVisible(p);
    await p.click('.lang-bar-close');
    const hidden = !(await barVisible(p));
    const st = await p.evaluate(() => [localStorage.getItem('aidealist-lang-bar'), localStorage.getItem('aidealist-lang')]);
    await p.reload(); await sleep(SETTLE);
    const afterReload = await barVisible(p);
    await p.goto(B + '/privacy.html'); await sleep(SETTLE);
    const other = await barVisible(p);
    return [before && hidden && st[0] === 'dismissed' && st[1] === null && !afterReload && !other,
      `before=${before} hiddenAfterClose=${hidden} bar=${st[0]} lang=${st[1]} afterReload=${afterReload} otherPage=${other}`];
  } finally { await c.close(); }
});

test('a stored language choice decides the bar', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/'); await p.waitForLoadState();
    await p.click('a[data-lang-switch="pl"]');
    await p.waitForURL(u => u.pathname === '/', { timeout: 5000 }).catch(() => {});
    const stored = await p.evaluate(() => localStorage.getItem('aidealist-lang'));
    await p.goto(B + '/about/'); await sleep(SETTLE);
    const plPage = await barVisible(p);
    await p.goto(B + '/en/about/'); await sleep(SETTLE);
    const enPage = await barVisible(p);
    const i = await barInfo(p);
    return [stored === 'pl' && !plPage && enPage && i.lang === 'pl' && i.href === '/about/', `stored=${stored} /about/ bar=${plPage} /en/about/ bar=${enPage} lang=${i && i.lang}`];
  } finally { await c.close(); }
});

test('bar is hidden without JavaScript', async browser => {
  const c = await newContext(browser, { locale: 'en-US', javaScriptEnabled: false });
  try {
    const p = await c.newPage();
    await p.goto(B + '/about/'); await sleep(SETTLE);
    const v = await barVisible(p);
    return [!v && path(p) === '/about/', `bar visible=${v} path=${path(p)}`];
  } finally { await c.close(); }
});

test('bar does not cause horizontal overflow at 390px', async browser => {
  const c = await newContext(browser, { locale: 'en-US', viewport: { width: 390, height: 800 } });
  try {
    const p = await c.newPage();
    await p.goto(B + '/about/'); await sleep(SETTLE);
    const v = await barVisible(p);
    const m = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    return [v && m[0] <= m[1], `bar=${v} scrollWidth=${m[0]} clientWidth=${m[1]}`];
  } finally { await c.close(); }
});

// --- translated post pair, discovered dynamically ---
let pair = null;
async function discoverPair() {
  if (pair) return pair;
  const html = await (await fetch(B + '/en/blog.html')).text();
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  const enPath = hrefs.find(h => /^\/en\/.*\/\d{4}\/\d{2}\/\d{2}\/[^"]+\.html$/.test(h));
  if (!enPath) throw new Error('no English post link found on /en/blog.html');
  const post = await (await fetch(B + enPath)).text();
  const m = post.match(/<link rel="alternate" hreflang="pl" href="([^"]+)"/);
  if (!m) throw new Error('English post has no hreflang pl link: ' + enPath);
  pair = { enPath, plPath: new URL(m[1]).pathname };
  return pair;
}

test('polish browser opening an English post stays and gets the Polish bar; the link goes to the Polish post', async browser => {
  const { enPath, plPath } = await discoverPair();
  const c = await newContext(browser, { locale: 'pl-PL' });
  try {
    const p = await c.newPage();
    await p.goto(B + enPath); await sleep(SETTLE);
    const stayed = path(p) === enPath;
    const v = await barVisible(p);
    const i = await barInfo(p);
    await p.click('.lang-bar-link');
    await p.waitForURL(u => u.pathname === plPath, { timeout: 5000 }).catch(() => {});
    const landed = path(p);
    const lang = await p.evaluate(() => localStorage.getItem('aidealist-lang'));
    await sleep(SETTLE);
    const bar2 = await barVisible(p);
    return [stayed && v && i.href === plPath && landed === plPath && lang === 'pl' && !bar2,
      `stayed=${stayed} bar=${v} href=${i && i.href} landed=${landed} aidealist-lang=${lang} barOnPolishPost=${bar2}`];
  } finally { await c.close(); }
});

test('english browser opening the Polish post stays and gets the English bar linking to the English post', async browser => {
  const { enPath, plPath } = await discoverPair();
  const r = await openBar(browser, 'en-US', plPath);
  const i = r.info || {};
  return [r.path === plPath && r.visible && i.lang === 'en' && i.href === enPath, `${plPath} -> ${r.path} bar=${r.visible} href=${i.href}`];
});

test('polish post links back to the English post via hreflang', async browser => {
  const { enPath, plPath } = await discoverPair();
  const c = await newContext(browser, { locale: 'pl-PL' });
  try {
    const p = await c.newPage();
    await p.goto(B + plPath, { referer: B + '/' });
    const alt = await p.getAttribute('link[rel=alternate][hreflang=en]', 'href');
    await p.goto(B + enPath, { referer: B + '/' });
    const canon = await p.getAttribute('link[rel=canonical]', 'href');
    return [!!alt && alt === canon, `alternate(en)=${alt} canonical=${canon}`];
  } finally { await c.close(); }
});

// --- consent dialog / analytics ---
const consent = p => p.evaluate(() => localStorage.getItem('aidealist-consent'));
const visible = p => p.isVisible('#consentDialog');

test('no Google request before consent', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    const shown = await poll(() => visible(p));
    await sleep(SETTLE);
    const cookies = (await c.cookies()).filter(x => x.name.startsWith('_ga')).length;
    return [shown && c.google.length === 0 && cookies === 0, `dialog=${shown} googleRequests=${c.google.length} gaCookies=${cookies}`];
  } finally { await c.close(); }
});

test('accept loads Google Analytics and is remembered', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await p.click('#accept');
    const g1 = await poll(() => c.google.length >= 1 && c.google.length);
    const hidden = !(await visible(p));
    const ls = await consent(p);
    await p.reload();
    const g2 = await poll(() => c.google.length > g1 && c.google.length);
    const reshown = await visible(p);
    return [hidden && g1 >= 1 && ls === 'granted' && !reshown && g2 > g1,
      `hidden=${hidden} g1=${g1} stored=${ls} afterReload: dialog=${reshown} g2=${g2} first=${c.google[0]}`];
  } finally { await c.close(); }
});

test('reject sends no Google request and can be reopened', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await p.click('#reject');
    await p.waitForSelector('#consentDialog', { state: 'hidden', timeout: 5000 }).catch(() => {});
    const v1 = await visible(p), g1 = c.google.length;
    await p.reload(); await sleep(SETTLE);
    const v2 = await visible(p), g2 = c.google.length;
    await p.click('#change');
    const v3 = await visible(p);
    return [!v1 && g1 === 0 && !v2 && g2 === 0 && v3, `hiddenAfterReject=${!v1} g1=${g1} shownAfterReload=${v2} g2=${g2} reopened=${v3}`];
  } finally { await c.close(); }
});

test('granted consent can be changed to denied', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await p.click('#accept');
    await poll(() => c.google.length >= 1);
    await p.click('#change');
    const opened = await visible(p);
    await p.click('#reject');
    const [ls, disabled] = await p.evaluate(() => [localStorage.getItem('aidealist-consent'), window['ga-disable-G-ER1BHLEXEH']]);
    return [opened && ls === 'denied' && disabled === true, `reopened=${opened} stored=${ls} ga-disable=${disabled}`];
  } finally { await c.close(); }
});

test('Escape closes the consent dialog without storing a choice', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await p.click('#accept');
    await poll(() => c.google.length >= 1);
    await p.click('#change');
    const opened = await visible(p);
    await p.keyboard.press('Escape');
    await p.waitForSelector('#consentDialog', { state: 'hidden', timeout: 5000 }).catch(() => {});
    const hidden = !(await visible(p));
    const ls = await consent(p);
    return [opened && hidden && ls === 'granted', `reopened=${opened} hidden=${hidden} stored=${ls}`];
  } finally { await c.close(); }
});

test('dismiss hides the dialog and stores nothing', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await poll(() => visible(p));
    await p.click('#dismiss');
    await p.waitForSelector('#consentDialog', { state: 'hidden', timeout: 5000 }).catch(() => {});
    const hidden = !(await visible(p));
    const ls = await consent(p);
    await p.reload(); await sleep(SETTLE);
    const reshown = await visible(p);
    return [hidden && ls === null && c.google.length === 0, `hidden=${hidden} stored=${ls} reshownAfterReload=${reshown} googleRequests=${c.google.length}`];
  } finally { await c.close(); }
});

test('site works without JavaScript', async browser => {
  const c = await newContext(browser, { locale: 'en-US', javaScriptEnabled: false });
  try {
    const p = await c.newPage();
    await p.goto(B + '/'); await sleep(SETTLE);
    const u = path(p);
    const dlg = await visible(p);
    const cookieBtn = await p.isVisible('#change');
    await p.click('a[data-lang-switch="en"]'); await p.waitForLoadState();
    const u2 = path(p);
    await p.click('nav a:has-text("About")'); await p.waitForLoadState();
    const u3 = path(p);
    return [u === '/' && !dlg && !cookieBtn && u2 === '/en/' && u3 === '/en/about/', `${u} dialog=${dlg} cookieBtn=${cookieBtn} switch->${u2} nav->${u3}`];
  } finally { await c.close(); }
});

// --- language rules ---
const sessionRef = p => p.evaluate(() => sessionStorage.getItem('aidealist-referrer'));

test('any Polish entry in the browser language list sends /en/ to /', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    await c.addInitScript(() => {
      Object.defineProperty(Navigator.prototype, 'languages', { get: () => ['en-US', 'pl'] });
    });
    const p = await c.newPage();
    await p.goto(B + '/en/');
    await p.waitForURL(u => u.pathname === '/', { timeout: 5000 }).catch(() => {});
    return [path(p) === '/', `languages=['en-US','pl'] /en/ -> ${path(p)}`];
  } finally { await c.close(); }
});

test('arriving from a search engine is not redirected', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/', { referer: 'https://www.google.com/' });
    await sleep(SETTLE);
    return [path(p) === '/', `referrer google.com, en-US / -> ${path(p)}`];
  } finally { await c.close(); }
});

test('arriving from another site is redirected and the referrer is kept for analytics', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/', { referer: 'https://www.linkedin.com/feed/' });
    await p.waitForURL(u => u.pathname === '/en/', { timeout: 5000 }).catch(() => {});
    const ref = await sessionRef(p);
    return [path(p) === '/en/' && ref === 'https://www.linkedin.com/feed/', `referrer linkedin.com / -> ${path(p)} sessionStorage=${ref}`];
  } finally { await c.close(); }
});

test('redirect preserves query string and hash', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/?utm_source=x#top');
    await p.waitForURL(u => u.pathname === '/en/', { timeout: 5000 }).catch(() => {});
    const u = new URL(p.url());
    return [u.pathname + u.search + u.hash === '/en/?utm_source=x#top', `-> ${u.pathname}${u.search}${u.hash}`];
  } finally { await c.close(); }
});

test('Google-InspectionTool is not redirected', async browser => {
  const got = await landing(browser, 'en-US', '/', '/', { userAgent: 'Mozilla/5.0 (compatible; Google-InspectionTool/1.0)' });
  return [got === '/', `Google-InspectionTool / -> ${got}`];
});

// --- consent: edge cases ---
test('reject then accept in the same page view enables analytics', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await p.click('#reject');
    await p.click('#change');
    await p.click('#accept');
    const g = await poll(() => c.google.length >= 1 && c.google.length);
    const disabled = await p.evaluate(() => window['ga-disable-G-ER1BHLEXEH']);
    return [g >= 1 && disabled === false, `googleRequests=${g} ga-disable=${disabled}`];
  } finally { await c.close(); }
});

async function cookiesGone(browser, base, cookieDomain) {
  const url = new URL(base);
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(base + '/en/about/');
    await p.click('#accept');
    await poll(() => c.google.length >= 1);
    const set = cookieDomain
      ? [{ name: '_ga', value: 'GA1.1.1.1', domain: cookieDomain, path: '/' }, { name: '_ga_ER1BHLEXEH', value: 'GS1.1.1', domain: cookieDomain, path: '/' }]
      : [{ name: '_ga', value: 'GA1.1.1.1', url: base }, { name: '_ga_ER1BHLEXEH', value: 'GS1.1.1', url: base }];
    await c.addCookies(set);
    const before = (await c.cookies()).filter(x => x.name.startsWith('_ga')).length;
    await p.click('#change');
    await p.click('#reject');
    await sleep(200);
    const after = (await c.cookies()).filter(x => x.name.startsWith('_ga')).length;
    return [before === 2 && after === 0, `host=${url.hostname} domain=${cookieDomain || '(host-only)'} gaCookies before=${before} after=${after}`];
  } finally { await c.close(); }
}

test('granted -> denied deletes _ga and _ga_<ID> cookies (host-only)', browser => cookiesGone(browser, B, null));

test('granted -> denied deletes _ga cookies set on the parent domain', async () => {
  // Maps www.aidealist.test to localhost so a cookie on .aidealist.test (like .aidealist.pl) can be tested.
  const browser = await chromium.launch({ args: ['--host-resolver-rules=MAP *.aidealist.test 127.0.0.1'] });
  try {
    const base = B.replace('127.0.0.1', 'www.aidealist.test');
    return await cookiesGone(browser, base, '.aidealist.test');
  } finally { await browser.close(); }
});

test('consent dialog focus: not stolen on auto show; moves in on 🍪; returns on close', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/en/about/');
    await poll(() => visible(p));
    const auto = await p.evaluate(() => document.activeElement && document.activeElement.id);
    await p.click('#accept');
    await p.focus('#change');
    await p.keyboard.press('Enter');
    const inDialog = await p.evaluate(() => document.activeElement && document.activeElement.id);
    const described = await p.getAttribute('#consentDialog', 'aria-describedby');
    await p.keyboard.press('Escape');
    const back = await p.evaluate(() => document.activeElement && document.activeElement.id);
    return [auto !== 'accept' && inDialog === 'accept' && back === 'change' && !!described, `autoShowFocus=${auto || 'body'} afterOpen=${inDialog} afterClose=${back} describedby=${described}`];
  } finally { await c.close(); }
});

// Google uses on-page text for snippets; the dialog is the first text in <body>
// and Googlebot's renderer sees it open, so it must sit inside data-nosnippet.
test('consent dialog is excluded from search snippets (data-nosnippet)', async browser => {
  const c = await newContext(browser, { locale: 'pl-PL', userAgent: GOOGLEBOT_UA });
  try {
    const p = await c.newPage();
    await p.goto(B + '/');
    const shown = await poll(() => visible(p));
    const excluded = await p.evaluate(() => !!document.querySelector('#consentDialog').closest('div[data-nosnippet], span[data-nosnippet], section[data-nosnippet]'));
    return [excluded, `shownToGooglebot=${shown} insideNosnippet=${excluded}`];
  } finally { await c.close(); }
});

// --- feeds and 404 ---
test('one feed per language, both valid XML', async browser => {
  const get = async u => (await fetch(B + u)).text();
  const [pl, en] = [await get('/feed.xml'), await get('/en/feed.xml')];
  const links = x => [...x.matchAll(/<entry[\s\S]*?<link href="([^"]+)"/g)].map(m => new URL(m[1]).pathname);
  const plL = links(pl), enL = links(en);
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    const parse = async xml => p.evaluate(x => { const d = new DOMParser().parseFromString(x, 'application/xml'); return d.getElementsByTagName('parsererror').length === 0; }, xml);
    const okXml = (await parse(pl)) && (await parse(en));
    const ok = okXml && plL.length > 0 && enL.length > 0 && plL.every(l => !l.startsWith('/en/')) && enL.every(l => l.startsWith('/en/'));
    return [ok, `xml=${okXml} feed.xml entries=${plL.length} (en links ${plL.filter(l => l.startsWith('/en/')).length}) en/feed.xml entries=${enL.length} (non-en ${enL.filter(l => !l.startsWith('/en/')).length})`];
  } finally { await c.close(); }
});

test('404 page is noindex and has no canonical', async browser => {
  const c = await newContext(browser, { locale: 'en-US' });
  try {
    const p = await c.newPage();
    await p.goto(B + '/404.html');
    const robots = await p.getAttribute('meta[name=robots]', 'content');
    const canon = await p.locator('link[rel=canonical]').count();
    return [robots === 'noindex' && canon === 0, `robots=${robots} canonicalLinks=${canon}`];
  } finally { await c.close(); }
});

test('no console, page or HTTP errors on key pages', async browser => {
  const bad = [];
  const pages = ['/', '/en/', '/about/', '/en/blog.html'];
  try { pages.push((await discoverPair()).enPath); } catch (e) { bad.push(e.message); }
  for (const u of pages) {
    const c = await newContext(browser, { locale: 'pl-PL' });
    try {
      const p = await c.newPage();
      p.on('console', m => { if (m.type() === 'error') bad.push(`${u} console: ${m.text()}`); });
      p.on('pageerror', e => bad.push(`${u} pageerror: ${e.message}`));
      p.on('response', r => { if (r.url().startsWith(B) && r.status() >= 400) bad.push(`${u} ${r.status()} ${r.url()}`); });
      p.on('requestfailed', r => { if (r.url().startsWith(B)) bad.push(`${u} failed ${r.url()}`); });
      // same-origin referer so the language redirect does not move us off the page
      await p.goto(B + u, { referer: B + '/' });
      await p.waitForLoadState('load');
      await sleep(300);
    } finally { await c.close(); }
  }
  return [bad.length === 0, bad.length ? bad.join(' | ') : `0 errors on ${pages.length} pages`];
});

(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  for (const [name, fn] of cases) {
    let ok, ev;
    try { [ok, ev] = await fn(browser); } catch (e) { ok = false; ev = 'exception: ' + e.message.split('\n')[0]; }
    if (!ok) failed++;
    results.push(ok);
    console.log(`${ok ? 'PASS' : 'FAIL'} ${name} — ${ev}`);
  }
  await browser.close();
  console.log(`\n${cases.length - failed}/${cases.length} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
