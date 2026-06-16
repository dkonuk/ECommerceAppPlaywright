import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type AddCartItemPayload, type UpdateCartItemPayload } from '@api/types';

export class CartClient extends BaseAPIClient {
    async get(): Promise<APIResponse> {
        return this._get('/api/cart');
    }

    async addItem(payload: AddCartItemPayload): Promise<APIResponse> {
        return this._post('/api/cart/items', payload);
    }

    async updateItem(itemId: number, payload: UpdateCartItemPayload): Promise<APIResponse> {
        return this._put(`/api/cart/items/${itemId}`, payload);
    }

    async removeItem(itemId: number): Promise<APIResponse> {
        return this._delete(`/api/cart/items/${itemId}`);
    }

    async clear(): Promise<APIResponse> {
        return this._delete('/api/cart');
    }
}