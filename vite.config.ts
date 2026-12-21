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

/** Mirror Vercel's /cz -> /cz.html rewrite in local Vite dev & preview servers. */
function localCzRewrite(): Plugin {
  const rewrite = (
    req: { url?: string },
    _res: unknown,
    next: () => void,
  ) => {
    if (req.url && /^\/cz(\/|\?|$)/i.test(req.url)) {
      const qIdx = req.url.indexOf('?');
      const qs = qIdx >= 0 ? req.url.slice(qIdx) : '';
      req.url = `/cz.html${qs}`;
    }
    next();
  };

  return {
    name: 'local-cz-rewrite',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), devOnlyAdStudio(), localCzRewrite()],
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
