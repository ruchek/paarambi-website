import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(rootDir, './src') } },
  build: { target: 'es2020', cssCodeSplit: true },
  server: {
    // Allow the ngrok tunnel host (otherwise Vite returns "Blocked request").
    allowedHosts: ['relapsing-roman-depth.ngrok-free.dev', '.ngrok-free.dev'],
  },
});
