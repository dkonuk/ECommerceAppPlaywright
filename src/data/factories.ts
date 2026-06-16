import { type RegisterPayload, type CreateOrderPayload, type CreateReviewPayload, type ProductQuery } from '@api/types';
import { SeedData } from '@data/seed-data';

function uid(length = 8): string {
    return crypto.randomUUID().replace(/-/g, '').slice(0, length);
}

function pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(Math.random() * arr.length)]!;
}

const FIRST_NAMES = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Deniz', 'Mia', 'Kai'] as const;
const LAST_NAMES = ['Johnson', 'Demir', 'Smith', 'Yilmaz', 'Brown', 'Kaya', 'Davis'] as const;
const STREETS = ['Main St', 'Oak Ave', 'Pine Rd', 'Cedar Ln', 'Atatürk Blv'] as const;
const CITIES = ['Springfield', 'Riverside', 'Istanbul', 'Ankara', 'Izmir'] as const;
const COMMENTS = [
    'Great product! Exactly as described.',
    'Good value for the price. Would buy again.',
    'Fast shipping and solid build quality.',
    'Exceeded my expectations. Very happy with this.',
    'Average quality for the price point.',
] as const;

export const UserFactory = {
    create(overrides: Partial<RegisterPayload> = {}): RegisterPayload {
        const u = uid();
        return {
            email: `user_${u}@testmail.com`,
            name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
            password: `Test_${u.slice(0, 4)}!9`,
            ...overrides,
        };
    },
};

export const OrderFactory = {
    create(overrides: Partial<CreateOrderPayload> = {}): CreateOrderPayload {
        const num = Math.floor(Math.random() * 9000) + 100;
        return {
            shipping_address: `${num} ${pick(STREETS)}, ${pick(CITIES)}, 12345`,
            ...overrides,
        };
    },
};

export const ReviewFactory = {
    create(overrides: Partial<CreateReviewPayload> = {}): CreateReviewPayload {
        return {
            rating: pick([3, 4, 4, 5, 5]),
            comment: pick(COMMENTS),
            ...overrides,
        };
    },
};

export const ProductSearchFactory = {
    create(overrides: Partial<ProductQuery> = {}): ProductQuery {
        return {
            search: pick(SeedData.SEARCH_TERMS),
            sortBy: pick(['name', 'price', 'created_at', 'stock'] as const),
            order: pick(['asc', 'desc'] as const),
            page: 1,
            limit: 20,
            ...overrides,
        };
    },

    empty(overrides: Partial<ProductQuery> = {}): ProductQuery {
        return { search: 'xyzzy_no_match_00000', page: 1, limit: 20, ...overrides };
    },
};