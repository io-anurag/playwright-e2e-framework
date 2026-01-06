import { APIResponse, expect } from '@playwright/test';
import { BaseApiClient } from './base-client';

export interface CreateUserPayload {
  name: string;
  job: string;
}

export class UsersClient extends BaseApiClient {
  async listUsers(): Promise<APIResponse> {
    return this.get('/users');
  }

  async getUserById(id: number): Promise<APIResponse> {
    return this.get(`/users/${id}`);
  }

  async createUser(payload: CreateUserPayload): Promise<APIResponse> {
    return this.post('/users', { data: payload });
  }

  async assertSuccess(response: APIResponse, status = 200) {
    expect(response.status()).toBe(status);
  }

  async json<T>(response: APIResponse): Promise<T> {
    return response.json() as Promise<T>;
  }
}
