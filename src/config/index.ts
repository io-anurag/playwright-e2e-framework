import * as dotenv from 'dotenv';
import { defaultConfig } from './default';
import { devConfig } from './env.dev';
import { qaConfig } from './env.qa';
import { stageConfig } from './env.stage';
import { prodConfig } from './env.prod';
import { FrameworkConfig, ScreenshotMode, TraceMode, VideoMode } from './types';

dotenv.config();

type PartialConfig = Partial<FrameworkConfig>;

const envConfigMap: Record<string, PartialConfig> = {
  dev: devConfig,
  qa: qaConfig,
  stage: stageConfig,
  prod: prodConfig
};

function deepMerge<T>(base: T, override: Partial<T>): T {
  const result: any = Array.isArray(base) ? [...(base as any)] : { ...(base as any) };
  Object.entries(override || {}).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      result[key] = value.slice();
    } else if (typeof value === 'object' && typeof (base as any)[key] === 'object') {
      result[key] = deepMerge((base as any)[key], value as any);
    } else {
      result[key] = value;
    }
  });
  return result as T;
}

function parseScreenshotMode(value?: string): ScreenshotMode | undefined {
  if (!value) return undefined;
  const normalized = value.toLowerCase();
  if (normalized === 'on' || normalized === 'only-on-failure' || normalized === 'off') return normalized as ScreenshotMode;
  return undefined;
}

function parseTraceMode(value?: string): TraceMode | undefined {
  if (!value) return undefined;
  const normalized = value.toLowerCase();
  if (normalized === 'on' || normalized === 'retain-on-failure' || normalized === 'off') return normalized as TraceMode;
  return undefined;
}

function parseVideoMode(value?: string): VideoMode | undefined {
  if (!value) return undefined;
  const normalized = value.toLowerCase();
  if (normalized === 'on' || normalized === 'retain-on-failure' || normalized === 'off') return normalized as VideoMode;
  return undefined;
}

function applyOverrides(config: FrameworkConfig): FrameworkConfig {
  const envName = process.env.ENVIRONMENT || process.env.ENV || config.environment;
  config.environment = envName;

  const baseUrl = process.env.UI_BASE_URL;
  const apiBaseUrl = process.env.API_BASE_URL;
  const browser = process.env.BROWSER as FrameworkConfig['browser']['name'];
  const headless = process.env.HEADLESS;
  const slowMo = process.env.SLOW_MO;
  const retries = process.env.RETRIES;
  const workers = process.env.WORKERS;
  const actionTimeout = process.env.ACTION_TIMEOUT;
  const navigationTimeout = process.env.NAVIGATION_TIMEOUT;
  const testTimeout = process.env.TEST_TIMEOUT;
  const expectTimeout = process.env.EXPECT_TIMEOUT;
  const screenshots = parseScreenshotMode(process.env.SCREENSHOTS);
  const trace = parseTraceMode(process.env.TRACE);
  const video = parseVideoMode(process.env.VIDEO);
  const token = process.env.AUTH_TOKEN;

  return {
    ...config,
    urls: {
      ...config.urls,
      uiBaseUrl: baseUrl || config.urls.uiBaseUrl,
      apiBaseUrl: apiBaseUrl || config.urls.apiBaseUrl
    },
    browser: {
      ...config.browser,
      name: browser || config.browser.name,
      headless: headless === undefined ? config.browser.headless : headless.toLowerCase() === 'true',
      slowMo: slowMo ? Number(slowMo) : config.browser.slowMo
    },
    timeouts: {
      ...config.timeouts,
      actionTimeout: actionTimeout ? Number(actionTimeout) : config.timeouts.actionTimeout,
      navigationTimeout: navigationTimeout ? Number(navigationTimeout) : config.timeouts.navigationTimeout,
      testTimeout: testTimeout ? Number(testTimeout) : config.timeouts.testTimeout,
      expectTimeout: expectTimeout ? Number(expectTimeout) : config.timeouts.expectTimeout
    },
    artifacts: {
      ...config.artifacts,
      screenshots: screenshots ?? config.artifacts.screenshots,
      trace: trace ?? config.artifacts.trace,
      video: video ?? config.artifacts.video
    },
    retries: retries ? Number(retries) : config.retries,
    workers: workers ? Number(workers) : config.workers,
    auth: {
      ...config.auth,
      token: token || config.auth?.token
    }
  };
}

export function loadConfig(): FrameworkConfig {
  const requestedEnv = process.env.ENVIRONMENT || process.env.ENV || defaultConfig.environment;
  const envOverrides = envConfigMap[requestedEnv] || {};

  const merged = deepMerge(defaultConfig, envOverrides);
  return applyOverrides(merged);
}
