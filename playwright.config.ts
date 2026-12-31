import { defineConfig, devices } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const url = 'http://localhost:4173/limena/';

// macOS 27 protects the data folder of the real Firefox, and the test build tries
// to share it, so it fails to start. Give the test build a folder of its own.
// https://github.com/microsoft/playwright/issues/42768
function firefoxLaunchOptions() {
  if (process.platform !== 'darwin') return {};
  const home = join(tmpdir(), 'limena-e2e-firefox');
  mkdirSync(home, { recursive: true });
  return { env: { ...process.env, CFFIXED_USER_HOME: home } };
}

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], launchOptions: firefoxLaunchOptions() },
    },
    { name: 'webkit', use: devices['Desktop Safari'] },
  ],
  // Test the same files that get published, not the development server.
  webServer: { command: 'pnpm build && pnpm preview --port 4173 --strictPort', url },
});
