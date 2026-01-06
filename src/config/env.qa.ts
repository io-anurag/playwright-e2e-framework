import { FrameworkConfig } from './types';

export const qaConfig: Partial<FrameworkConfig> = {
  environment: 'qa',
  urls: {
    uiBaseUrl: 'https://playwright.dev',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com'
  },
  browser: {
    name: 'chromium',
    headless: true
  },
  retries: 1
};
