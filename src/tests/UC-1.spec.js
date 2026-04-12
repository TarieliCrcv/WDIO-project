const loginPage = require("../PO/LoginPage");
const inventoryPage = require("../PO/InventoryPage");
const detailsPage = require("../PO/DetailsPage");
const logger = require("../configs/logger");

describe("UC-1", () => {
    const productName = 'Sauce Labs Fleece Jacket';
    let inventoryPageDetails;

    before(async ()=>{
        await loginPage.open();
        await loginPage.login('standard_user', 'secret_sauce');
        inventoryPageDetails = await inventoryPage.productDetails(productName);
    });
    
    it("Click on a product title", async () => {
        const initialUrl = await browser.getUrl();
        await inventoryPage.clickOnProductTitle(productName);
        expect(await browser.getUrl()).not.toBe(initialUrl);
    });

    it("Validate that the Price and Description on the Details Page match the data from the Inventory Page", async () => {
        logger.logProductVerification(productName);
        expect(inventoryPageDetails).toEqual({ 
            description: await detailsPage.productDesc(),
            price: await detailsPage.productPrice()
        });
    });

    it("Add the item to the cart from the Details Page", async () => {
        const buttonBefore = await detailsPage.addToCartButton().getText();
        await detailsPage.addToCart();
        const buttonAfter = await detailsPage.addToCartButton().getText();
        expect(buttonAfter).not.toBe(buttonBefore);
    });
});