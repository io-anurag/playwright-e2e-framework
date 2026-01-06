import { FrameworkConfig } from './types';

export const prodConfig: Partial<FrameworkConfig> = {
  environment: 'prod',
  urls: {
    uiBaseUrl: 'https://playwright.dev',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com'
  },
  retries: 2,
  workers: 6,
  artifacts: {
    screenshots: 'on',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  }
};
