import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const args = new Set(process.argv.slice(2));
const RUN_LIVE = args.has('--live') || args.has('--live-only');
const LIVE_ONLY = args.has('--live-only');

const results = [];

async function runCheck(name, fn) {
  try {
    const detail = await fn();
    results.push({ name, ok: true, detail });
    console.log(`[PASS] ${name}${detail ? ` — ${detail}` : ''}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ name, ok: false, detail: msg });
    console.error(`[FAIL] ${name} — ${msg}`);
  }
}

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function extractInlineScript(html, fileName) {
  const match = html.match(/<script>([\s\S]*?)<\/script>/i);
  assert.ok(match, `${fileName}: missing inline <script> block`);
  return match[1];
}

function extractBmapFromHtml(html, fileName) {
  const match = html.match(/var\s+bmap\s*=\s*(\{[^}]*\})\s*;/);
  assert.ok(match, `${fileName}: missing var bmap = {...};`);
  return JSON.parse(match[1]);
}

function runInlineBootstrap(scriptSource, urlStr, initialLang) {
  const u = new URL(urlStr);
  const appendedLinks = [];
  const doc = {
    documentElement: { lang: initialLang },
    title: '',
    createElement(tag) {
      return {
        tagName: tag.toUpperCase(),
        attrs: {},
        setAttribute(k, v) {
          this.attrs[k] = String(v);
        },
      };
    },
    head: {
      appendChild(node) {
        appendedLinks.push(node);
      },
    },
  };
  const context = {
    location: {
      search: u.search,
      pathname: u.pathname,
      hostname: u.hostname,
      href: u.href,
    },
    document: doc,
    URLSearchParams,
  };
  vm.runInNewContext(scriptSource, context);
  return { lang: doc.documentElement.lang, title: doc.title, appendedLinks };
}

function collectFilesRecursive(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFilesRecursive(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      assert.ok(addr && typeof addr === 'object');
      const port = addr.port;
      srv.close((closeErr) => {
        if (closeErr) reject(closeErr);
        else resolve(port);
      });
    });
  });
}

async function waitForServer(baseUrl, childRef, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (childRef.exited) {
      throw new Error(`vite preview exited early with code ${childRef.exitCode}: ${childRef.stderr}`);
    }
    try {
      const res = await fetch(`${baseUrl}/`);
      if (res.status >= 200 && res.status < 500) return;
    } catch {
      // keep polling until listening
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for vite preview at ${baseUrl}`);
}

async function killProcessTree(child) {
  if (!child || child.exitCode !== null) return;
  if (process.platform === 'win32' && child.pid) {
    await new Promise((resolve) => {
      const killer = spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
      killer.on('exit', () => resolve());
      killer.on('error', () => {
        try {
          child.kill('SIGKILL');
        } catch {
          // ignore
        }
        resolve();
      });
    });
    return;
  }
  child.kill('SIGTERM');
  await new Promise((resolve) => {
    const t = setTimeout(() => {
      try {
        child.kill('SIGKILL');
      } catch {
        // ignore
      }
      resolve();
    }, 2000);
    child.once('exit', () => {
      clearTimeout(t);
      resolve();
    });
  });
}

async function main() {
  const campaignPath = path.join(ROOT_DIR, 'src/config/campaign.json');
  const campaignRaw = readFileSync(campaignPath, 'utf8');
  const campaign = JSON.parse(campaignRaw);

  // (a) Config & Asset Integrity
  await runCheck('Config & public/assets/looks integrity', async () => {
    assert.ok(!campaignRaw.includes('REPLACE_WITH_'), 'campaign.json contains REPLACE_WITH_');
    assert.equal(campaign.enableBackButtonRedirect, false);
    assert.equal(campaign.bemobClickUrl, 'https://4xth8.bemobtrcks.com/click/1');
    assert.equal(campaign.backButtonClickUrl, 'https://4xth8.bemobtrcks.com/click/1?src=back');
    assert.equal(
      campaign.fallbackSmartlinkUrl,
      'https://p382hrn.charmingswain.org/eczpehh?s1=Fallback',
    );
    assert.equal(campaign.supportEmail, 'kontakt@bliskopl.online');
    assert.equal(campaign.locales?.cs?.bemobClickUrl, 'https://4xth8.bemobtrcks.com/click/1');
    assert.equal(
      campaign.locales?.cs?.fallbackSmartlinkUrl,
      'https://p382hrn.charmingswain.org/eczpehh?s1=FallbackCZ',
    );
    assert.equal(campaign.locales?.cs?.supportEmail, 'kontakt@pobliz.online');
    assert.deepEqual(campaign.bannerPersonaMap, {
      '27974458': 'klaudia',
      '27974459': 'kasia',
      '27974460': 'karolina',
      '27974461': 'mature',
    });

    const looks = ['klaudia', 'kasia', 'karolina', 'city', 'mature', 'cafe'];
    for (const id of looks) {
      for (const file of [`${id}.webp`, `${id}-card.webp`]) {
        const full = path.join(ROOT_DIR, 'public/assets/looks', file);
        assert.ok(existsSync(full), `Missing asset: public/assets/looks/${file}`);
        assert.ok(statSync(full).size > 0, `Empty asset: public/assets/looks/${file}`);
      }
    }
    return '12 WebP files & live campaign.json verified';
  });

  // (b) Vercel Headers, Rewrites & Host Regex
  await runCheck('vercel.json headers/rewrites/regex & absence of public/_headers', async () => {
    assert.ok(
      !existsSync(path.join(ROOT_DIR, 'public/_headers')),
      'public/_headers must be deleted (single source of truth in vercel.json)',
    );

    const vercelCfg = JSON.parse(readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8'));
    const rootHeaderBlock = vercelCfg.headers?.find((h) => h.source === '/(.*)');
    assert.ok(rootHeaderBlock, 'Missing /(.*) header block in vercel.json');
    const rootHeaderMap = Object.fromEntries(
      rootHeaderBlock.headers.map((h) => [h.key.toLowerCase(), h.value]),
    );
    assert.equal(rootHeaderMap['x-content-type-options'], 'nosniff');
    assert.equal(rootHeaderMap['referrer-policy'], 'no-referrer-when-downgrade');

    const assetHeaderBlock = vercelCfg.headers?.find((h) => h.source === '/assets/(.*)');
    assert.ok(assetHeaderBlock, 'Missing /assets/(.*) header block in vercel.json');
    const assetHeaderMap = Object.fromEntries(
      assetHeaderBlock.headers.map((h) => [h.key.toLowerCase(), h.value]),
    );
    assert.equal(assetHeaderMap['cache-control'], 'public, max-age=31536000, immutable');

    const rewrites = vercelCfg.rewrites ?? [];
    for (const src of ['/', '/index.html']) {
      assert.ok(
        rewrites.some(
          (r) =>
            r.source === src &&
            r.destination === '/cz.html' &&
            r.has?.some((h) => h.type === 'host' && h.value === 'pobliz.online'),
        ),
        `Missing pobliz.online -> /cz.html rewrite for ${src}`,
      );
      assert.ok(
        rewrites.some(
          (r) =>
            r.source === src &&
            r.destination === '/cz.html' &&
            r.has?.some((h) => h.type === 'host' && h.value === 'www.pobliz.online'),
        ),
        `Missing www.pobliz.online -> /cz.html rewrite for ${src}`,
      );
      assert.ok(
        rewrites.some((r) => r.source === src && !r.has && r.destination === '/pl.html'),
        `Missing fallback ${src} -> /pl.html rewrite`,
      );
    }

    const regexRewriteRoot = rewrites.find(
      (r) =>
        r.source === '/' &&
        r.destination === '/cz.html' &&
        r.has?.some((h) => h.type === 'host' && typeof h.value === 'object' && h.value?.re),
    );
    const regexRewriteIndex = rewrites.find(
      (r) =>
        r.source === '/index.html' &&
        r.destination === '/cz.html' &&
        r.has?.some((h) => h.type === 'host' && typeof h.value === 'object' && h.value?.re),
    );
    assert.ok(regexRewriteRoot && regexRewriteIndex, 'Missing host regex rewrite for / or /index.html');
    const reStr = regexRewriteRoot.has[0].value.re;
    assert.equal(
      reStr,
      regexRewriteIndex.has[0].value.re,
      'Host regex mismatch between / and /index.html rewrites',
    );
    const hostRe = new RegExp(reStr);
    for (const czHost of [
      'pobliz.online',
      'www.pobliz.online',
      'blizko.cz',
      'blizkocz.online',
      'dnesvecer.cz',
      'dnesvecer.online',
    ]) {
      assert.ok(hostRe.test(czHost), `Host regex must match ${czHost}`);
    }
    for (const plHost of ['bliskopl.online', 'www.bliskopl.online', 'blizko.pl', 'blizkopl.online']) {
      assert.ok(!hostRe.test(plHost), `Host regex must NOT match ${plHost}`);
    }
    return 'Headers, / & /index.html rewrites, and RE2 host regex verified';
  });

  if (!LIVE_ONLY) {
    // (c) node:vm Inline Bootstrap Script Checks
    await runCheck('index.html & cz.html inline scripts (node:vm)', async () => {
      const bmapJson = JSON.stringify(campaign.bannerPersonaMap);
      const indexHtml = readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
      const czHtml = readFileSync(path.join(ROOT_DIR, 'cz.html'), 'utf8');

      const indexScript = extractInlineScript(indexHtml, 'index.html').replace(
        /\/\*__BANNER_PERSONA_MAP__\*\/\{\}/g,
        bmapJson,
      );
      const czScript = extractInlineScript(czHtml, 'cz.html').replace(
        /\/\*__BANNER_PERSONA_MAP__\*\/\{\}/g,
        bmapJson,
      );

      const r1 = runInlineBootstrap(indexScript, 'https://bliskopl.online/', 'pl');
      assert.equal(r1.lang, 'pl');
      assert.equal(r1.appendedLinks[0]?.href, '/assets/looks/klaudia.webp');

      const r2 = runInlineBootstrap(indexScript, 'https://blizko.pl/', 'pl');
      assert.equal(r2.lang, 'pl', 'blizko.pl must stay pl');

      const r3 = runInlineBootstrap(indexScript, 'https://blizkopl.online/', 'pl');
      assert.equal(r3.lang, 'pl', 'blizkopl.online must stay pl');

      const r4 = runInlineBootstrap(indexScript, 'https://pobliz.online/', 'pl');
      assert.equal(r4.lang, 'cs', 'pobliz.online must resolve to cs');

      const r5 = runInlineBootstrap(indexScript, 'https://bliskopl.online/?bannerId=27974461', 'pl');
      assert.equal(r5.lang, 'pl');
      assert.equal(r5.appendedLinks[0]?.href, '/assets/looks/mature.webp');

      const r6 = runInlineBootstrap(
        indexScript,
        'https://bliskopl.online/?bid={bannerid}&bannerId=27974460',
        'pl',
      );
      assert.equal(r6.appendedLinks[0]?.href, '/assets/looks/karolina.webp');

      const r7 = runInlineBootstrap(indexScript, 'https://bliskopl.online/?LANG=CS', 'pl');
      assert.equal(r7.lang, 'cs');

      const c1 = runInlineBootstrap(czScript, 'https://pobliz.online/?bannerId=27974461', 'cs');
      assert.equal(c1.lang, 'cs');
      assert.equal(c1.appendedLinks[0]?.href, '/assets/looks/mature.webp');

      const c2 = runInlineBootstrap(czScript, 'https://pobliz.online/?LANG=pl', 'cs');
      assert.equal(c2.lang, 'pl');

      const c3 = runInlineBootstrap(
        czScript,
        'https://pobliz.online/?LOOK={look}&Name=Tereza',
        'cs',
      );
      assert.equal(c3.appendedLinks[0]?.href, '/assets/looks/klaudia.webp');

      return '10 inline bootstrap scenarios passed';
    });

    // (d) Vite ssrLoadModule Runtime Unit Tests
    await runCheck('Vite ssrLoadModule unit tests (tracking, i18n, cities, citiesCz)', async () => {
      const prevWindow = globalThis.window;
      const viteServer = await createServer({
        root: ROOT_DIR,
        server: { middlewareMode: true },
        appType: 'custom',
        logLevel: 'silent',
      });

      try {
        globalThis.window = {
          location: {
            search: '',
            pathname: '/',
            hostname: 'localhost',
            href: 'http://localhost/',
          },
          history: { pushState() {} },
          addEventListener() {},
          removeEventListener() {},
        };

        const tracking = await viteServer.ssrLoadModule('/src/lib/tracking.ts');
        const i18n = await viteServer.ssrLoadModule('/src/data/i18n.ts');
        const cities = await viteServer.ssrLoadModule('/src/data/cities.ts');
        const citiesCz = await viteServer.ssrLoadModule('/src/data/citiesCz.ts');

        // Case-insensitive tracking + macro skipping
        globalThis.window.location = {
          search:
            '?clickId=CID1&bannerId=27974459&zoneId=Z1&bemobData=BD1&city=Praha%2C%20CZ&c=CZ1&v=B',
          pathname: '/',
          hostname: 'pobliz.online',
          href: 'https://pobliz.online/',
        };
        const ctx1 = tracking.parseCampaignContext();
        assert.equal(ctx1.locale, 'cs');
        assert.equal(ctx1.variant, 'b');
        assert.equal(ctx1.bannerId, '27974459');
        assert.equal(ctx1.look, 'kasia');
        assert.equal(ctx1.name, 'kasia');
        assert.equal(ctx1.zoneId, 'Z1');
        assert.equal(ctx1.clickId, 'CID1');
        assert.equal(ctx1.bemobData, 'BD1');
        assert.equal(ctx1.rawCity, 'Praha, CZ');
        assert.equal(ctx1.creativeId, 'CZ1');

        globalThis.window.location = {
          search: '?cid={clickId}&clickId=REAL_CID&bid={bannerid}&bannerId=27974461&zone={zoneid}&zoneId=Z99',
          pathname: '/',
          hostname: 'bliskopl.online',
          href: 'https://bliskopl.online/',
        };
        const ctx2 = tracking.parseCampaignContext();
        assert.equal(ctx2.locale, 'pl');
        assert.equal(ctx2.clickId, 'REAL_CID');
        assert.equal(ctx2.bannerId, '27974461');
        assert.equal(ctx2.zoneId, 'Z99');
        assert.equal(ctx2.look, 'mature');

        const outUrl = new URL(
          tracking.buildOutboundClickUrl(ctx1, {
            personaId: 'kasia',
            source: 'cta',
            answers: { intent: 'casual', age: '37-44' },
          }),
        );
        // BeMob /click/1 must ONLY receive bemobdata (never cid or extra params that BeMob forwards onto Offer URL)
        assert.equal(outUrl.toString(), 'https://4xth8.bemobtrcks.com/click/1?bemobdata=BD1');
        assert.equal(outUrl.searchParams.has('cid'), false, 'BeMob /click/1 must never duplicate cid');
        assert.equal(outUrl.searchParams.has('zone'), false);
        assert.equal(outUrl.searchParams.has('bid'), false);
        assert.equal(outUrl.searchParams.has('c'), false);
        assert.equal(outUrl.searchParams.has('p'), false);
        assert.equal(outUrl.searchParams.has('src'), false);

        const outNoBemobData = tracking.buildOutboundClickUrl(
          { ...ctx1, bemobData: null },
          { personaId: 'kasia', source: 'cta' },
        );
        assert.equal(outNoBemobData, 'https://4xth8.bemobtrcks.com/click/1');

        assert.equal(tracking.getOutboundOrigin('pl'), 'https://4xth8.bemobtrcks.com');
        assert.equal(tracking.getOutboundOrigin('cs'), 'https://4xth8.bemobtrcks.com');
        assert.equal(tracking.getSupportEmail('pl'), 'kontakt@bliskopl.online');
        assert.equal(tracking.getSupportEmail('cs'), 'kontakt@pobliz.online');

        // resolveLocale
        assert.equal(i18n.resolveLocale('?LANG=PL', '/cz', 'pobliz.online'), 'pl');
        assert.equal(i18n.resolveLocale('?GEO=CZ', '/', 'bliskopl.online'), 'cs');
        assert.equal(i18n.resolveLocale('', '/cz', 'bliskopl.online'), 'cs');
        assert.equal(i18n.resolveLocale('', '/', 'pobliz.online'), 'cs');
        assert.equal(i18n.resolveLocale('', '/', 'blizko.cz'), 'cs');
        assert.equal(i18n.resolveLocale('', '/', 'bliskopl.online'), 'pl');
        assert.equal(i18n.resolveLocale('', '/', 'blizko.pl'), 'pl');
        assert.equal(i18n.resolveLocale('', '/', 'blizkopl.online'), 'pl');
        assert.equal(i18n.resolveLocale('', '/', 'localhost'), 'pl');

        // resolveCzechCity
        assert.deepEqual(citiesCz.resolveCzechCity('Praha, Czechia'), {
          display: 'Praha',
          locative: 'v Praze',
          isFallback: false,
        });
        assert.deepEqual(
          citiesCz.resolveCzechCity('České Budějovice, Jihočeský kraj, Czechia'),
          {
            display: 'České Budějovice',
            locative: 'v Českých Budějovicích',
            isFallback: false,
          },
        );
        assert.deepEqual(citiesCz.resolveCzechCity('Praha 10-Vršovice'), {
          display: 'Praha',
          locative: 'v Praze',
          isFallback: false,
        });
        assert.deepEqual(citiesCz.resolveCzechCity('Frýdek-Místek'), {
          display: 'Frýdek-Místek',
          locative: 've Frýdku-Místku',
          isFallback: false,
        });
        assert.deepEqual(citiesCz.resolveCzechCity('Frýdek-Místek-Lískovec'), {
          display: 'Frýdek-Místek',
          locative: 've Frýdku-Místku',
          isFallback: false,
        });
        assert.deepEqual(citiesCz.resolveCzechCity('Brno - Královo-Pole'), {
          display: 'Brno',
          locative: 'v Brně',
          isFallback: false,
        });
        assert.equal(citiesCz.resolveCzechCity('{city}').isFallback, true);
        assert.equal(citiesCz.resolveCzechCity('Czechia, Prague').isFallback, true);

        // resolvePolishCity
        assert.deepEqual(cities.resolvePolishCity('Warszawa-Mokotów'), {
          display: 'Warszawa',
          locative: 'w Warszawie',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Warszawa - Praga-Północ'), {
          display: 'Warszawa',
          locative: 'w Warszawie',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Kraków, Poland'), {
          display: 'Kraków',
          locative: 'w Krakowie',
          isFallback: false,
        });
        assert.deepEqual(
          cities.resolvePolishCity('Gorzów Wielkopolski, Lubusz Voivodeship, Poland'),
          {
            display: 'Gorzów Wielkopolski',
            locative: 'w Gorzowie Wielkopolskim',
            isFallback: false,
          },
        );
        assert.deepEqual(cities.resolvePolishCity('Bielsko-Biała, Śląskie, Poland'), {
          display: 'Bielsko-Biała',
          locative: 'w Bielsku-Białej',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Bielsko-Biała-Lipnik'), {
          display: 'Bielsko-Biała',
          locative: 'w Bielsku-Białej',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Jastrzębie-Zdrój'), {
          display: 'Jastrzębie-Zdrój',
          locative: 'w Jastrzębiu-Zdroju',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Kędzierzyn-Koźle'), {
          display: 'Kędzierzyn-Koźle',
          locative: 'w Kędzierzynie-Koźlu',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Skarżysko-Kamienna'), {
          display: 'Skarżysko-Kamienna',
          locative: 'w okolicy Skarżysko-Kamienna',
          isFallback: false,
        });
        assert.deepEqual(cities.resolvePolishCity('Czechowice-Dziedzice'), {
          display: 'Czechowice-Dziedzice',
          locative: 'w okolicy Czechowice-Dziedzice',
          isFallback: false,
        });

        return 'tracking, i18n, cities, citiesCz unit tests passed';
      } finally {
        if (prevWindow === undefined) {
          delete globalThis.window;
        } else {
          globalThis.window = prevWindow;
        }
        await viteServer.close();
      }
    });
  }

  // (e) Built dist/ Bundle Checks
  let localJsRelPath = null;
  let localJsHash = null;

  if (!LIVE_ONLY) {
    await runCheck('dist/ production bundle checks', async () => {
      const distDir = path.join(ROOT_DIR, 'dist');
      assert.ok(existsSync(distDir), 'dist/ directory missing (run npm run build first)');
      assert.ok(existsSync(path.join(distDir, 'pl.html')), 'Missing dist/pl.html');
      assert.ok(existsSync(path.join(distDir, 'cz.html')), 'Missing dist/cz.html');
      assert.ok(!existsSync(path.join(distDir, 'index.html')), 'dist/index.html must NOT exist');
      assert.ok(!existsSync(path.join(distDir, '_headers')), 'dist/_headers must NOT exist');

      const plHtml = readFileSync(path.join(distDir, 'pl.html'), 'utf8');
      const czHtml = readFileSync(path.join(distDir, 'cz.html'), 'utf8');
      assert.match(plHtml, /<html\b[^>]*\blang="pl"/i);
      assert.match(czHtml, /<html\b[^>]*\blang="cs"/i);
      assert.ok(!plHtml.includes('/*__BANNER_PERSONA_MAP__*/'), 'pl.html has unreplaced placeholder');
      assert.ok(!czHtml.includes('/*__BANNER_PERSONA_MAP__*/'), 'cz.html has unreplaced placeholder');
      assert.deepEqual(extractBmapFromHtml(plHtml, 'dist/pl.html'), campaign.bannerPersonaMap);
      assert.deepEqual(extractBmapFromHtml(czHtml, 'dist/cz.html'), campaign.bannerPersonaMap);

      const jsMatchPl = plHtml.match(/src="(\/assets\/[^"]+\.js)"/);
      const jsMatchCz = czHtml.match(/src="(\/assets\/[^"]+\.js)"/);
      const cssMatchPl = plHtml.match(/href="(\/assets\/[^"]+\.css)"/);
      assert.ok(jsMatchPl && jsMatchCz && cssMatchPl, 'Missing built JS/CSS asset references');
      assert.equal(jsMatchPl[1], jsMatchCz[1], 'pl.html and cz.html should share main JS bundle');
      localJsRelPath = jsMatchPl[1];

      const jsFullPath = path.join(distDir, localJsRelPath.replace(/^\//, ''));
      const cssFullPath = path.join(distDir, cssMatchPl[1].replace(/^\//, ''));
      assert.ok(existsSync(jsFullPath), `Missing ${localJsRelPath}`);
      assert.ok(existsSync(cssFullPath), `Missing ${cssMatchPl[1]}`);

      const jsBuf = readFileSync(jsFullPath);
      const jsText = jsBuf.toString('utf8');
      localJsHash = sha256(jsBuf);

      assert.ok(jsText.includes('4xth8.bemobtrcks.com/click/1'), 'JS missing bemobClickUrl');
      assert.ok(jsText.includes('p382hrn.charmingswain.org/eczpehh'), 'JS missing fallbackSmartlinkUrl');
      assert.ok(jsText.includes('bemobdata'), 'JS missing bemobdata');
      assert.ok(jsText.includes('kontakt@bliskopl.online'), 'JS missing PL supportEmail');
      assert.ok(jsText.includes('kontakt@pobliz.online'), 'JS missing CS supportEmail');

      for (const file of collectFilesRecursive(distDir)) {
        if (!/\.(html|js|css)$/i.test(file)) continue;
        const text = readFileSync(file, 'utf8');
        assert.ok(
          !/REPLACE_WITH_[A-Z0-9_]+/.test(text),
          `${file} contains unreplaced REPLACE_WITH_* placeholder`,
        );
        assert.ok(!text.includes('AdStudioPreview'), `${file} leaks AdStudioPreview`);
        assert.ok(!text.includes('PROPELLERADS PUSH STUDIO'), `${file} leaks dev studio copy`);
      }

      return `${localJsRelPath} sha256=${localJsHash.slice(0, 12)}...`;
    });

    // (f) Local vite preview Server Check
    await runCheck('vite preview HTTP server checks', async () => {
      assert.ok(localJsRelPath && localJsHash, 'dist/ check must pass before vite preview check');
      const port = await getFreePort();
      const baseUrl = `http://127.0.0.1:${port}`;
      const viteBin = path.join(ROOT_DIR, 'node_modules/vite/bin/vite.js');
      assert.ok(existsSync(viteBin), 'Missing node_modules/vite/bin/vite.js');

      const childRef = { exited: false, exitCode: null, stderr: '' };
      const child = spawn(
        process.execPath,
        [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
        { cwd: ROOT_DIR, stdio: ['ignore', 'pipe', 'pipe'] },
      );
      child.stderr.on('data', (chunk) => {
        childRef.stderr += chunk.toString();
      });
      child.on('exit', (code) => {
        childRef.exited = true;
        childRef.exitCode = code;
      });

      try {
        await waitForServer(baseUrl, childRef);

        const checks = [
          { path: '/', expectedLang: 'pl' },
          { path: '/index.html', expectedLang: 'pl' },
          { path: '/cz', expectedLang: 'cs' },
          { path: '/cz/', expectedLang: 'cs' },
        ];
        for (const c of checks) {
          const res = await fetch(`${baseUrl}${c.path}`);
          assert.equal(res.status, 200, `GET ${c.path} returned ${res.status}`);
          const html = await res.text();
          assert.match(
            html,
            new RegExp(`<html\\b[^>]*\\blang="${c.expectedLang}"`, 'i'),
            `GET ${c.path} expected lang="${c.expectedLang}"`,
          );
        }

        const assetRes = await fetch(`${baseUrl}/assets/looks/klaudia.webp`);
        assert.equal(assetRes.status, 200);
        assert.match(assetRes.headers.get('content-type') ?? '', /image\/webp/i);
        await assetRes.arrayBuffer();

        const jsRes = await fetch(`${baseUrl}${localJsRelPath}`);
        assert.equal(jsRes.status, 200);
        const servedHash = sha256(Buffer.from(await jsRes.arrayBuffer()));
        assert.equal(servedHash, localJsHash, 'Served JS SHA-256 mismatch with dist/');

        return `127.0.0.1:${port} all routes 200 & SHA-256 verified`;
      } finally {
        await killProcessTree(child);
      }
    });
  }

  // (g) Optional Live Production Endpoint Verification (--live / --live-only)
  if (RUN_LIVE) {
    await runCheck('Live endpoints (pobliz.online & bliskopl.online)', async () => {
      const htmlTargets = [
        { url: 'https://pobliz.online/', expectedLang: 'cs' },
        { url: 'https://pobliz.online/index.html', expectedLang: 'cs' },
        { url: 'https://pobliz.online/cz', expectedLang: 'cs' },
        { url: 'https://bliskopl.online/', expectedLang: 'pl' },
        { url: 'https://bliskopl.online/index.html', expectedLang: 'pl' },
        { url: 'https://bliskopl.online/cz', expectedLang: 'cs' },
      ];

      const jsPaths = new Set();

      for (const target of htmlTargets) {
        const res = await fetch(target.url, { redirect: 'follow' });
        assert.equal(res.status, 200, `${target.url} returned HTTP ${res.status}`);
        assert.equal(
          (res.headers.get('x-content-type-options') ?? '').toLowerCase(),
          'nosniff',
          `${target.url} missing X-Content-Type-Options: nosniff`,
        );
        assert.equal(
          (res.headers.get('referrer-policy') ?? '').toLowerCase(),
          'no-referrer-when-downgrade',
          `${target.url} missing Referrer-Policy: no-referrer-when-downgrade`,
        );

        const html = await res.text();
        assert.match(
          html,
          new RegExp(`<html\\b[^>]*\\blang="${target.expectedLang}"`, 'i'),
          `${target.url} expected <html lang="${target.expectedLang}">`,
        );
        assert.deepEqual(
          extractBmapFromHtml(html, target.url),
          campaign.bannerPersonaMap,
          `${target.url} bmap mismatch`,
        );
        const jsMatch = html.match(/src="(\/assets\/[^"]+\.js)"/);
        assert.ok(jsMatch, `${target.url} missing /assets/*.js script tag`);
        jsPaths.add(new URL(jsMatch[1], target.url).toString());
      }

      for (const origin of ['https://pobliz.online', 'https://bliskopl.online']) {
        const imgRes = await fetch(`${origin}/assets/looks/klaudia.webp`);
        assert.equal(imgRes.status, 200, `${origin}/assets/looks/klaudia.webp returned ${imgRes.status}`);
        assert.match(imgRes.headers.get('content-type') ?? '', /image\/webp/i);
        assert.match(imgRes.headers.get('cache-control') ?? '', /immutable/i);
        await imgRes.arrayBuffer();
      }

      const liveHashes = [];
      for (const jsUrl of jsPaths) {
        const jsRes = await fetch(jsUrl);
        assert.equal(jsRes.status, 200, `${jsUrl} returned ${jsRes.status}`);
        const buf = Buffer.from(await jsRes.arrayBuffer());
        const text = buf.toString('utf8');
        assert.ok(text.includes('4xth8.bemobtrcks.com/click/1'), `${jsUrl} missing bemobClickUrl`);
        assert.ok(text.includes('p382hrn.charmingswain.org/eczpehh'), `${jsUrl} missing fallbackSmartlinkUrl`);
        assert.ok(text.includes('bemobdata'), `${jsUrl} missing bemobdata`);
        assert.ok(
          !/REPLACE_WITH_[A-Z0-9_]+/.test(text),
          `${jsUrl} contains unreplaced REPLACE_WITH_* placeholder`,
        );
        assert.ok(!text.includes('AdStudioPreview'), `${jsUrl} leaks AdStudioPreview`);
        const liveHash = sha256(buf);
        if (localJsHash) {
          assert.equal(liveHash, localJsHash, `${jsUrl} SHA-256 differs from local dist/ bundle`);
        }
        liveHashes.push(liveHash.slice(0, 12));
      }

      return `6 HTML routes + 2 WebP assets + live JS (${liveHashes.join(', ')}) verified`;
    });
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
