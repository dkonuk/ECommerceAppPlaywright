import { request, type FullConfig } from '@playwright/test';
import { config } from '@config/test-config';
import { AdminClient } from '@api/admin.client';
import { expectOk } from '@api/base.client';

async function globalSetup(_config: FullConfig): Promise<void> {
    const ctx = await request.newContext({ baseURL: config.apiUrl });
    const admin = new AdminClient(ctx);
    try {
        await expectOk(await admin.reset());
        await expectOk(await admin.seed({ userCount: 20, productCount: 100, categoryCount: 10 }));
    } finally {
        await ctx.dispose();
    }
}

export default globalSetup;