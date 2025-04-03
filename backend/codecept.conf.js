exports.config = {
    tests: './tests/**/*_test.js',
    output: './output',
    helpers: {
        Playwright: {
            // url: 'https://www.google.com',
            url: 'https://m247p1.rdsm2.bsscommerce.com',
            browser: 'chromium',
            windowSize: '1920x1080',
            waitForTimeout: 5000,
            show: false,
        },
        SoftExpectHelper: {},
        REST: {},

        CustomHelper: {
            require: './tests/helpers/playwright.helper.js'//replace in backend service
        }
    },

    gherkin: {
        features: './tests/features/*.feature',
        steps: [
            './tests/step-definitions/create-todos.steps.js'
        ]
    },

    include: {
        testingPage: './tests/pages/magento.page.js'
    },

    plugins: {
        tryTo: {
            enabled: true
        }
    },

    bootstrap: null,
    mocha: {},
    name: 'codecept demo tests'
}
