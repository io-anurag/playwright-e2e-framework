export type ScreenshotMode = 'on' | 'only-on-failure' | 'off';
export type TraceMode = 'on' | 'retain-on-failure' | 'off';
export type VideoMode = 'on' | 'retain-on-failure' | 'off';

export interface UrlConfig {
  uiBaseUrl: string;
  apiBaseUrl: string;
}

export interface BrowserConfig {
  name: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  slowMo?: number;
}

export interface TimeoutConfig {
  actionTimeout: number;
  navigationTimeout: number;
  testTimeout: number;
  expectTimeout: number;
}

export interface ArtifactConfig {
  screenshots: ScreenshotMode;
  trace: TraceMode;
  video: VideoMode;
}

export interface AuthConfig {
  token?: string;
  username?: string;
  password?: string;
  extraHeaders?: Record<string, string>;
}

export interface FrameworkConfig {
  environment: string;
  urls: UrlConfig;
  browser: BrowserConfig;
  timeouts: TimeoutConfig;
  retries: number;
  workers: number;
  artifacts: ArtifactConfig;
  auth?: AuthConfig;
}
