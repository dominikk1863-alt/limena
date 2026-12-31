import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      'apps/web',
      { test: { name: 'model', include: ['packages/model/src/**/*.test.ts'] } },
      { test: { name: 'method-guard', include: ['packages/method-guard/src/**/*.test.ts'] } },
    ],
  },
});
