import { defineConfig, devices } from '@playwright/test';
import { loadConfig } from './src/config';

const cfg = loadConfig();

const projectMap = {
  chromium: {
    name: 'Chromium',
    use: { ...devices['Desktop Chrome'] }
  },
  firefox: {
    name: 'Firefox',
    use: { ...devices['Desktop Firefox'] }
  },
  webkit: {
    name: 'WebKit',
    use: { ...devices['Desktop Safari'] }
  }
} as const;

const selectedProject = projectMap[cfg.browser.name] || projectMap.chromium;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: cfg.retries,
  workers: cfg.workers,
  timeout: cfg.timeouts.testTimeout,
  expect: {
    timeout: cfg.timeouts.expectTimeout
  },
  reporter: [
    ['line'],
    ['html', { outputFolder: 'reports/html', open: 'never' }]
  ],
  use: {
    baseURL: cfg.urls.uiBaseUrl,
    actionTimeout: cfg.timeouts.actionTimeout,
    navigationTimeout: cfg.timeouts.navigationTimeout,
    headless: cfg.browser.headless,
    viewport: null,
    launchOptions: {
      args: ['--start-maximized']
    },
    screenshot: cfg.artifacts.screenshots,
    video: cfg.artifacts.video,
    trace: cfg.artifacts.trace,
    extraHTTPHeaders: cfg.auth?.extraHeaders,
  },
  projects: [
    {
      ...selectedProject,
      use: {
        ...selectedProject.use,
        viewport: null,
        deviceScaleFactor: undefined
      }
    }
  ],
  outputDir: 'reports/artifacts'
});
