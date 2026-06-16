import {type Page, expect} from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto(path = '/'): Promise<void> {
        await this.page.goto(path);
        await this.waitForAppReady();
    }

    async waitForAppReady(): Promise<void> {
        await expect(this.page.locator('.loading')).toHaveCount(0);
    }
}

