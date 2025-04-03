/**
 *
 * @type {I | CodeceptJS.actor | CustomHelper}
 */
const I = actor();

class AbstractPage {
    isLoaded = false;
    warnings = [];
    async init() {
        if (!this.isLoaded) {
            I.say(`I load ${await I.getTestingSite()}`);
            //TODO prisma load data
            I.amOnPage('/');
            I.executeScript(() => sessionStorage.clear())
            I.refreshPage()
            this.isLoaded = true;
        }
    }

    goBack() {
        I.executeScript(() => history.go(-1))
    }

    alertWarning () {
        I.flushSoftAssertions()
    }
}
module.exports.AbstractPage = AbstractPage;
