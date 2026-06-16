import {type Page, type Locator, expect} from  '@playwright/test';


export class Header {
    private readonly root: Locator;

    readonly homeLink: Locator;
    readonly productsLink: Locator;
    readonly cartLink: Locator;
    readonly ordersLink: Locator;
    readonly loginLink: Locator;
    readonly registerLink: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.root = page.getByRole('banner');

        this.homeLink = this.root.getByRole('link', { name: 'Home' });
        this.productsLink = this.root.getByRole('link', { name: 'Products' });
        this.cartLink = this.root.getByRole('link', { name: 'Cart' });
        this.ordersLink = this.root.getByRole('link', { name: 'Orders' });
        this.loginLink = this.root.getByRole('link', { name: 'Login' });
        this.registerLink = this.root.getByRole('link', { name: 'Register' });
        this.logoutButton = this.root.getByRole('button', { name: 'Logout' });
    }

    async gotoLogin(): Promise<void> {
        await this.loginLink.click();
    }

    async gotoProducts(): Promise<void> {
        await this.productsLink.click();
    }

    async gotoCart(): Promise<void> {
        await this.cartLink.click();
    }

    async gotoOrders(): Promise<void> {
        await this.ordersLink.click();
    }

    async gotoRegister(): Promise<void> {
        await this.registerLink.click();
    }

    async logout(): Promise<void> {
        await this.logoutButton.click();
    }

    userMenuLink(name: string): Locator {
        return this.root.getByRole('link', { name });
    }

    async expectLoggedIn(): Promise<void> {
        await expect(this.logoutButton).toBeVisible();
    }

    async expectLoggedOut(): Promise<void> {
        await expect(this.loginLink).toBeVisible();
    }

    async isLoggedIn(): Promise<boolean> {
        return await this.logoutButton.isVisible();
    }
}