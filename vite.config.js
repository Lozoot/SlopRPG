import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves this repo at https://<user>.github.io/SlopRPG/
  base: '/SlopRPG/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    // Phaser is a single large chunk; don't warn about it.
    chunkSizeWarningLimit: 1500,
  },
});
