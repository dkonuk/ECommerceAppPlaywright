import {
    test as base,
    expect,
    type Page,
    type APIRequestContext,
} from '@playwright/test';
import { config } from '@config/test-config';
import { AuthClient } from '@api/auth.client';
import { ProductsClient } from '@api/products.client';
import { AdminClient } from '@api/admin.client';
import { CartClient } from '@api/cart.client';
import { OrdersClient } from '@api/orders.client';
import { UsersClient } from '@api/users.client';
import { ReviewsClient } from '@api/reviews.client';
import { expectOk } from '@api/base.client';
import { type AuthResponse } from '@api/types';
import { UserFactory } from '@data/factories';

export interface TestUser {
    email: string;
    password: string;
    name: string;
    token: string;
    id: number;
}

export interface UserApiClients {
    cart: CartClient;
    orders: OrdersClient;
    users: UsersClient;
    reviews: ReviewsClient;
}