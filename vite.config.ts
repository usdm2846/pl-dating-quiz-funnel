import { existsSync, readFileSync, renameSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

function devOnlyAdStudio(): Plugin {
  let isBuild = false;
  return {
    name: 'dev-only-ad-studio',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    resolveId(id) {
      if (id === 'virtual:ad-studio') return '\0virtual:ad-studio';
    },
    load(id) {
      if (id !== '\0virtual:ad-studio') return;
      if (isBuild) {
        return 'export const DevAdStudio = null;';
      }
      return "export { AdStudioPreview as DevAdStudio } from './src/components/AdStudioPreview';";
    },
  };
}

/**
 * Bake src/config/campaign.json's bannerPersonaMap into index.html and cz.html
 * so PropellerAds ?bid={bannerid} preloads the exact hero portrait at t=0ms.
 */
function injectBannerPersonaMap(): Plugin {
  const getMapJson = () => {
    try {
      const raw = readFileSync(resolve(rootDir, 'src/config/campaign.json'), 'utf8');
      const cfg = JSON.parse(raw) as { bannerPersonaMap?: Record<string, string> };
      return JSON.stringify(cfg.bannerPersonaMap ?? {});
    } catch {
      return '{}';
    }
  };

  return {
    name: 'inject-banner-persona-map',
    transformIndexHtml(html) {
      return html.replace(/\/\*__BANNER_PERSONA_MAP__\*\/\{\}/g, getMapJson());
    },
  };
}

/**
 * Production build: rename dist/index.html -> dist/pl.html so Vercel evaluates
 * vercel.json host-based rewrites on "/" BEFORE filesystem static matching
 * (pobliz.online/ -> /cz.html with static <html lang="cs">, bliskopl.online/ -> /pl.html).
 * Also mirrors both /cz -> /cz.html and / -> /pl.html in local vite preview.
 */
function multiGeoEntries(): Plugin {
  let isBuild = false;

  return {
    name: 'multi-geo-entries',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    closeBundle() {
      if (!isBuild) return;
      const idxPath = resolve(rootDir, 'dist/index.html');
      const plPath = resolve(rootDir, 'dist/pl.html');
      if (existsSync(idxPath)) {
        renameSync(idxPath, plPath);
      }
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && /^\/cz(\/|\?|$)/i.test(req.url)) {
          const qIdx = req.url.indexOf('?');
          const qs = qIdx >= 0 ? req.url.slice(qIdx) : '';
          req.url = `/cz.html${qs}`;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url) {
          next();
          return;
        }
        const qIdx = req.url.indexOf('?');
        const pathname = qIdx >= 0 ? req.url.slice(0, qIdx) : req.url;
        const qs = qIdx >= 0 ? req.url.slice(qIdx) : '';

        if (/^\/cz(\/|$)/i.test(pathname)) {
          req.url = `/cz.html${qs}`;
        } else if (pathname === '/' || pathname === '/index.html') {
          req.url = `/pl.html${qs}`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), devOnlyAdStudio(), injectBannerPersonaMap(), multiGeoEntries()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        cz: resolve(rootDir, 'cz.html'),
      },
    },
  },
});
