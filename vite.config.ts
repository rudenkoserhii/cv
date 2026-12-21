import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/cv/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    outDir: 'build',
    sourcemap: false,
  },
  server: {
    port: 3000,
  },
});
