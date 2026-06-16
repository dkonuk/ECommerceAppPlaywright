import { type APIResponse } from '@playwright/test';
import { BaseAPIClient } from '@api/base.client';
import { type CreateReviewPayload, type ReviewQuery } from '@api/types';

export class ReviewsClient extends BaseAPIClient {
    async getByProductId(productId: number, query?: ReviewQuery): Promise<APIResponse> {
        return this._get(`/api/reviews/products/${productId}`, query);
    }

    async create(productId: number, payload: CreateReviewPayload): Promise<APIResponse> {
        return this._post(`/api/reviews/products/${productId}`, payload);
    }

    async update(reviewId: number, payload: CreateReviewPayload): Promise<APIResponse> {
        return this._put(`/api/reviews/${reviewId}`, payload);
    }

    async delete(reviewId: number): Promise<APIResponse> {
        return this._delete(`/api/reviews/${reviewId}`);
    }
}