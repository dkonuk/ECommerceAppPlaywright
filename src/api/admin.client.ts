import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type SeedPayload } from '@api/types';

export class AdminClient extends BaseAPIClient {
    async reset(): Promise<APIResponse> {
        return this._post('/api/admin/reset');
    }

    async seed(payload?: SeedPayload): Promise<APIResponse> {
        return this._post('/api/admin/seed', payload);
    }

    async createBulkUsers(count: number): Promise<APIResponse> {
        return this._post(`/api/admin/users/bulk?count=${count}`);
    }

    async createBulkOrders(count: number): Promise<APIResponse> {
        return this._post(`/api/admin/orders/bulk?count=${count}`);
    }

    async getStats(): Promise<APIResponse> {
        return this._get('/api/admin/stats');
    }
}