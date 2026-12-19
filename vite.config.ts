import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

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

export default defineConfig({
  plugins: [react(), tailwindcss(), devOnlyAdStudio()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
  },
});
