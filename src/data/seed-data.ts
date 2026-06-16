export const SeedData = {
    ADMIN_EMAIL: 'user1@test.com',
    ADMIN_PASSWORD: 'password123',
    USER_PASSWORD: 'password123',
    USER_COUNT: 20,

    CATEGORIES: [
        'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports',
        'Toys', 'Beauty', 'Automotive', 'Food', 'Health',
    ],

    CATEGORY_IDS: {
        Electronics: 1,
        Clothing: 2,
        Books: 3,
        'Home & Garden': 4,
        Sports: 5,
        Toys: 6,
        Beauty: 7,
        Automotive: 8,
        Food: 9,
        Health: 10,
    },

    SEARCH_TERMS: [
        'Laptop', 'Smartphone', 'Headphones', 'T-Shirt', 'Jeans',
        'Chair', 'Lamp', 'Basketball', 'Lipstick', 'Vitamins',
    ],
} as const;

export function seededUserEmail(n: number): string {
    if (!Number.isInteger(n) || n < 1 || n > SeedData.USER_COUNT) {
        throw new Error(`Seeded user index must be 1-${SeedData.USER_COUNT}, got ${n}`);
    }
    return `user${n}@test.com`;
}