import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test/e2e',
  use: {
    baseURL: 'http://localhost:8000',
    headless: true,
  },
  webServer: {
    command: 'npx web-dev-server --node-resolve --port 8000',
    port: 8000,
    reuseExistingServer: !process.env.CI,
  },
});
