import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type RegisterPayload, type LoginPayload } from '@api/types';

export class AuthClient extends BaseAPIClient {
    async register(payload: RegisterPayload): Promise<APIResponse> {
        return this._post('/api/auth/register', payload);
    }

    async login(payload: LoginPayload): Promise<APIResponse> {
        return this._post('/api/auth/login', payload);
    }

    async me(): Promise<APIResponse> {
        return this._get('/api/auth/me');
    }

    async logout(): Promise<APIResponse> {
        return this._post('/api/auth/logout');
    }
}