import { test as base, APIRequestContext, request } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { UsersClient } from '../api/users.client';
import { FrameworkConfig } from '../config/types';
import { loadConfig } from '../config';

export type WorkerFixtures = {
  config: FrameworkConfig;
  apiContext: APIRequestContext;
};

export type TestFixtures = {
  homePage: HomePage;
  usersClient: UsersClient;
};

export type FrameworkFixtures = TestFixtures & WorkerFixtures;

export const test = base.extend<TestFixtures, WorkerFixtures>({
  config: [async ({}, use) => {
    const cfg = loadConfig();
    await use(cfg);
  }, { scope: 'worker' }],

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  apiContext: [async ({ config }, use) => {
    const headers: Record<string, string> = { ...config.auth?.extraHeaders };
    if (config.auth?.token) headers.Authorization = `Bearer ${config.auth.token}`;

    const apiContext = await request.newContext({
      baseURL: config.urls.apiBaseUrl,
      extraHTTPHeaders: headers,
      ignoreHTTPSErrors: true
    });

    await use(apiContext);
    await apiContext.dispose();
  }, { scope: 'worker' }],

  usersClient: async ({ apiContext }, use) => {
    await use(new UsersClient(apiContext));
  }
});

export const expect = test.expect;
