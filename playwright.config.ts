import { PlaywrightTestConfig } from '@playwright/test';
const config: PlaywrightTestConfig = {
    timeout: 30000,
    testDir: './tests',
    testMatch: /.*\.test\.ts/,
    use: {
        browserName: 'chromium',
        headless: false,
    },
    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium',
            },
        },
        {
            name: 'firefox',
            use: {
                browserName: 'firefox',
            },
        },
    ],
};

export default config;