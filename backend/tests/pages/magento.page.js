const {EcommercePage} = require("./ecommerce.page.js");
/**
 *
 * @type {I | CodeceptJS.actor | CustomHelper}
 */
const I = actor();

class MagentoPage extends EcommercePage {
    headerElement = 'header.page-header';
    footerElement = 'footer.page-footer';
    menuElement = 'nav.navigation';
    productItemElement = '.product-item';
    addToCartButton = 'button.action.tocart';
}
module.exports = new MagentoPage();
module.exports.MagentoPage = MagentoPage;

