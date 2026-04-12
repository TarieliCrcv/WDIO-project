const loginPage = require("../PO/LoginPage");
const inventoryPage = require("../PO/InventoryPage");
const detailsPage = require("../PO/DetailsPage");

describe("UC-2", () => {
    let footer;
    
    before(async ()=>{
        await loginPage.open();
        await loginPage.login('standard_user', 'secret_sauce');
        footer = await inventoryPage.footer
    });

    it("Scroll to the footer", async () => {
        if (await footer.isExisting()) {
            await footer.scrollIntoView();
        } else {
            await browser.execute(() => window.scrollTo(0, document.body.scrollHeight));
        };
        expect(await footer.isDisplayed()).toBe(true);
    });

    it("Verify that the Twitter, Facebook, and LinkedIn links exist", async () => {
        expect(await inventoryPage.verifySocialsExist()).toBe(true);
    });
    
    it("Verify that clicking a social link opens the correct URL in a new tab/window", async () => {
        expect(await inventoryPage.verifySocialLinkOpensNewTab('twitter', 'x.com')).toBe(true);
        expect(await inventoryPage.verifySocialLinkOpensNewTab('facebook', 'facebook.com')).toBe(true);
        expect(await inventoryPage.verifySocialLinkOpensNewTab('linkedin','linkedin.com')).toBe(true);
    });
});
