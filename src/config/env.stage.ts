import { FrameworkConfig } from './types';

export const stageConfig: Partial<FrameworkConfig> = {
  environment: 'stage',
  urls: {
    uiBaseUrl: 'https://playwright.dev',
    apiBaseUrl: 'https://jsonplaceholder.typicode.com'
  },
  retries: 2
};
