import {defineConfig, devices} from "@playwright/test";
import dotenv from 'dotenv';
import * as process from "node:process";

dotenv.config();

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';

export default defineConfig({
    testDir: './tests',

    globalSetup: './src/global-setup.ts',

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    use: {
        baseURL: BASE_URL,

        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',

        actionTimeout: 10000,
    },
    projects: [
        {
            name: 'ui',
            testDir: './tests/ui',
            use: {
                ...devices['Desktop Chrome'],
            },
        },
        {
            name: 'api',
            testDir: './tests/api',
        },
    ],

    // webServer: {
    //   command: 'docker compose up',
    //   url: BASE_URL,
    //   reuseExistingServer: !process.env.CI,
    //   timeout: 120_000,
    // },
});

