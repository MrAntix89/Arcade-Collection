import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // Important for Electron to load relative paths
  server: {
    port: 3000,
  },
  build: {
    target: 'esnext',
    outDir: 'dist'
  },
});
