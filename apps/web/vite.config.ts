import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // GitHub Pages serves the app from https://<owner>.github.io/limena/
  base: '/limena/',
  plugins: [react()],
  // Publish the licenses of bundled libraries next to the code that contains them.
  build: { license: { fileName: 'licenses.md' } },
  test: { name: 'web', environment: 'jsdom', include: ['src/**/*.test.{ts,tsx}'] },
});
