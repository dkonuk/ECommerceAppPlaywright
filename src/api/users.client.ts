import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type UpdateProfilePayload, type ChangePasswordPayload } from '@api/types';

export class UsersClient extends BaseAPIClient {
    async getProfile(): Promise<APIResponse> {
        return this._get('/api/users/profile');
    }

    async updateProfile(payload: UpdateProfilePayload): Promise<APIResponse> {
        return this._put('/api/users/profile', payload);
    }

    async changePassword(payload: ChangePasswordPayload): Promise<APIResponse> {
        return this._put('/api/users/password', payload);
    }
}