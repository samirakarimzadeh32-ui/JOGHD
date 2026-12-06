نام فایل: vite.config.js
مسیر / پوشه: ریشه اصلی پروژه (Root: /)
import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets'
  },
  server: {
    host: true,
    port: 5173
  }
});

