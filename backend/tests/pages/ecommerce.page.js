const {AbstractPage} = require("./abstract.page.js");

/**
 *
 * @type {I | CodeceptJS.actor | CustomHelper}
 */
const I = actor();

class EcommercePage extends AbstractPage {

    headerElement = null;
    footerElement = null;
    menuElement = null;
    menuItemLevelLocate = (parent, level) => `${parent} .ui-menu-item.level${level}`;
    menuItemLinkLocate = menuLocate => `${menuLocate} > a`;
    productItemElement = null;
    addToCartButton = null;

    async goto(path = '/') {
        await this.init();
        I.amOnPage(path);
        await this.quickLook();
    }

    async quickLook() {
        await this.seeHeader();
        await this.seeMenu();
        await this.seeFooter();
    }

    async tryRandomTopMenuItem() {
        await this.tryRandomChildMenuItem(0, this.menuElement);
    }

    async tryRandomChildMenuItem(level, element) {
        const childMenu = this.menuItemLevelLocate(element, level);
        const looking = await tryTo(() => {
            I.moveCursorTo(element);
            I.seeElement(childMenu);
        });
        if (looking) {
            const childNumber = await I.grabNumberOfVisibleElements(childMenu);
            const randomNumber = await I.getRandomInt(childNumber);
            if (randomNumber > 0) {
                const menuItemLocate = `${childMenu}:nth-child(${randomNumber})`;
                await this.tryRandomChildMenuItem(level + 1, menuItemLocate)
            }
        } else {
            await this.clickAndRedirect(this.menuItemLinkLocate(element));
        }

    }

    async clickAndRedirect(element) {
        I.click(element);
        await this.quickLook();
    }

    addToCart(locator = null) {
        const button = I.locateClickable(locate(this.addToCartButton).inside(locator));
        I.click(button);
        this.quickLook();
    }

    async seeHeader() {
        I.softAssert(() => I.seeElement(this.headerElement));
    }

    async seeFooter() {
        I.softAssert(() => I.seeElement(this.footerElement));
    }

    async seeMenu() {
        I.softAssert(() => I.seeElement(this.menuElement));
    }

    async seeProductItem() {
        I.softAssert(() => I.seeElement(this.productItemElement));
    }
}
module.exports.EcommercePage = EcommercePage;
