import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

    testDir: './tests',

    timeout: 60000,

    workers: 1,

    retries: 0,

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['allure-playwright', {
            resultsDir: 'allure-results'
        }]
    ],

    use: {

        baseURL: process.env.BASE_URL,

        browserName: 'chromium',

        channel: 'chrome',

        headless: false,

        viewport: null,

        launchOptions: {
            args: ['--start-maximized']
        },

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'

    }

});
