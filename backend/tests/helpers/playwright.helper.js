let Helper = codecept_helper;

class CustomHelper extends Helper {
    helperCode = 'Playwright'

    async getTestingSite() {
        let client = this.helpers[this.helperCode]
        return client.options.url
    }

    locateChild(parent, locator, nth = 1) {
        let client = this.helpers[this.helperCode]
        console.log(client._locate(parent.find(locator)).at());
        return [];
    }

    /**
     * Random from 0 to max
     * @param max {number}
     * @returns {number}
     */
    getRandomInt(max) {
        return Math.ceil(Math.random() * (max + 1)) - 1;
    }
}

module.exports = CustomHelper;
