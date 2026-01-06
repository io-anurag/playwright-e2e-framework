import { FrameworkConfig } from './types';

export const defaultConfig: FrameworkConfig = {
  environment: 'dev',
  urls: {
    uiBaseUrl: 'https://playwright.dev',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com'
  },
  browser: {
    name: 'chromium',
    headless: true,
    slowMo: 0
  },
  timeouts: {
    actionTimeout: 15000,
    navigationTimeout: 30000,
    testTimeout: 60000,
    expectTimeout: 5000
  },
  retries: 0,
  workers: 4,
  artifacts: {
    screenshots: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off'
  },
  auth: {
    token: '',
    extraHeaders: {}
  }
};
