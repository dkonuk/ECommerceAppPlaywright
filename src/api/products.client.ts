import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type ProductQuery } from '@api/types';

export class ProductsClient extends BaseAPIClient {
    async getAll(query?: ProductQuery): Promise<APIResponse> {
        return this._get('/api/products', query);
    }

    async getById(id: number): Promise<APIResponse> {
        return this._get(`/api/products/${id}`);
    }

    async getCategories(): Promise<APIResponse> {
        return this._get('/api/products/categories/all');
    }
}