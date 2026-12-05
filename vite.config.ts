import { defineConfig } from 'vite';

// 相对 base，保证 dist/ 放在任意静态目录（含子路径）都能直接打开。
export default defineConfig({
  base: './',
  build: {
    target: 'es2019',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1200,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
});
