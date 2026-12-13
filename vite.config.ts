import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const realRoot = fs.realpathSync(fileURLToPath(new URL('.', import.meta.url)));

export default defineConfig({
  root: realRoot,
  base: './',
  plugins: [react(), tailwindcss()],
});
