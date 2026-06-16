import { type Page, type Locator } from '@playwright/test';
import { BasePage} from "@pages/base.page";

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.getByTestId('login-email');
        this.passwordInput = page.getByTestId('login-password');
        this.submitButton = page.getByTestId('login-submit');
        this.errorMessage = page.locator('.error');
    }

    override async goto(): Promise<void> {
        await super.goto('/login');
    }
    async enterEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }
    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }
    async submit(): Promise<void> {
        await this.submitButton.click();
    }

    async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.submit();
        await this.page.waitForURL((url) => !url.pathname.includes('/login'))
    }
}