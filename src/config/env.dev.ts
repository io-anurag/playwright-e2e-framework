import { FrameworkConfig } from './types';

export const devConfig: Partial<FrameworkConfig> = {
  environment: 'dev',
  urls: {
    uiBaseUrl: 'https://playwright.dev',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com'
  },
  browser: {
    name: 'chromium',
    headless: false
  },
  retries: 0
};
