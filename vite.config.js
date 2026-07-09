import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    entries: [resolve(projectRoot, 'index.html')],
    include: ['react', 'react-dom/client'],
    noDiscovery: true,
  },
  server: {
    fs: {
      allow: [projectRoot],
    },
  },
});