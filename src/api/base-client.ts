import { APIRequestContext, APIResponse, request } from '@playwright/test';
import { FrameworkConfig } from '../config/types';
import { loadConfig } from '../config';
import { logger } from '../utils/logger';

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number>;
  data?: unknown;
}

export class BaseApiClient {
  protected readonly context: APIRequestContext;

  constructor(context: APIRequestContext) {
    this.context = context;
  }

  async get(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug('GET ' + path, { params: options?.params });
    return this.context.get(path, { params: options?.params, headers: options?.headers });
  }

  async post(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug('POST ' + path, { body: options?.data });
    return this.context.post(path, { data: options?.data, params: options?.params, headers: options?.headers });
  }

  async put(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug('PUT ' + path, { body: options?.data });
    return this.context.put(path, { data: options?.data, params: options?.params, headers: options?.headers });
  }

  async delete(path: string, options?: RequestOptions): Promise<APIResponse> {
    logger.debug('DELETE ' + path, { params: options?.params });
    return this.context.delete(path, { params: options?.params, headers: options?.headers });
  }
}

export async function createApiContext(config?: FrameworkConfig): Promise<APIRequestContext> {
  const cfg = config || loadConfig();
  const headers: Record<string, string> = { ...cfg.auth?.extraHeaders };
  if (cfg.auth?.token) {
    headers.Authorization = `Bearer ${cfg.auth.token}`;
  }

  return request.newContext({
    baseURL: cfg.urls.apiBaseUrl,
    extraHTTPHeaders: headers,
    ignoreHTTPSErrors: true
  });
}
