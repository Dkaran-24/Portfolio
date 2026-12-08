import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function framesManifestPlugin() {
  const virtualModuleId = 'virtual:frames-manifest';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  function scanFrames(rootDir) {
    const framesDir = path.resolve(rootDir, 'public', 'frames');
    if (!fs.existsSync(framesDir)) return [];

    const files = fs
      .readdirSync(framesDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

    return files.map((file) => `./frames/${file}`);
  }

  let rootDir = process.cwd();

  return {
    name: 'frames-manifest-plugin',
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const frames = scanFrames(rootDir);
        return `export default ${JSON.stringify(frames)};`;
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), framesManifestPlugin()],
  server: {
    host: true,
    port: 5173,
    strictPort: false,
    watch: {
      ignored: ['**/karann_p-ezgif-split/**', '**/public/frames/**', '**/backup/**'],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    allowedHosts: ['back-washer-bumper-local.trycloudflare.com'],
  },
});
