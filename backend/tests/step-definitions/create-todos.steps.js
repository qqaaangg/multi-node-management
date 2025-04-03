/**
 *
 * @type {{I: CodeceptJS.actor | CustomHelper, testingPage: testingPage}}
 */
const {I, testingPage} = inject();


Given('I have not logged in', async () => {
    await testingPage.goto('/');
});
Given('I logged in', async () => {
    await testingPage.goto('/');
});

Given(/I have product with \$(\d+) price in my cart/, (price) => {
    I.amOnPage('/');
    testingPage.create({price});
    I.click('Add to cart');
});

When(/I try random top menu item/, async () => {
    await testingPage.tryRandomTopMenuItem();
})

When('I go back', () => {
    testingPage.goBack()
})

// or a simple string
When('I go to checkout process', () => {
    I.click('Checkout');
});

// parameters are passed in via Cucumber expressions
Then('I should see that total number of products is {int}', (num) => {
    I.see(num, '.cart');
});
Then('my order amount is ${int}', (sum) => { // eslint-disable-line
    I.see('Total: ' + sum);
});
Then('I see products', async () => { // eslint-disable-line
    await testingPage.seeProductItem()
});
Then('nothing happen', () => {
    testingPage.alertWarning();
})
