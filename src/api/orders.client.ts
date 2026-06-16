import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type CreateOrderPayload, type OrderQuery } from '@api/types';

export class OrdersClient extends BaseAPIClient {
    async create(payload: CreateOrderPayload): Promise<APIResponse> {
        return this._post('/api/orders', payload);
    }

    async getAll(query?: OrderQuery): Promise<APIResponse> {
        return this._get('/api/orders', query);
    }

    async getById(id: number): Promise<APIResponse> {
        return this._get(`/api/orders/${id}`);
    }

    async cancel(id: number): Promise<APIResponse> {
        return this._put(`/api/orders/${id}/cancel`);
    }
}