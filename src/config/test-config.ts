export interface TestConfig {
    readonly baseUrl: string;
    readonly apiUrl: string;
    readonly user: {
        readonly email: string;
        readonly password: string;
    };
}

function envOrDefault(key: string, fallback: string): string {
    const value = process.env[key];
    return value && value.trim() !== '' ? value : fallback;
}

function assertUrl(label: string, value: string): void {
    try {
        const parsed = new URL(value);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            throw new Error('not http/https');
        }
    } catch {
        throw new Error(`${label} must be a valid http(s) URL, got: "${value}"`);
    }
}

function buildConfig(): TestConfig {
    const baseUrl = envOrDefault('BASE_URL', 'http://localhost:3000');
    const apiUrl = envOrDefault('API_URL', 'http://localhost:3001');
    const email = envOrDefault('TEST_USER_EMAIL', 'user2@test.com');
    const password = envOrDefault('TEST_USER_PASSWORD', 'password123');

    assertUrl('BASE_URL', baseUrl);
    assertUrl('API_URL', apiUrl);

    if (password.length < 6) {
        throw new Error('TEST_USER_PASSWORD must be at least 6 characters');
    }

    return {
        baseUrl,
        apiUrl,
        user: { email, password },
    };
}

export const config: TestConfig = buildConfig();