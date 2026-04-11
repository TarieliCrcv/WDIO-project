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
    });

    it("Verify that the Twitter, Facebook, and LinkedIn links exist", async () => {
        await inventoryPage.verifySocialsExist();
    });
    
    it("Verify that clicking a social link opens the correct URL in a new tab/window", async () => {
        inventoryPage.verifySocialLinkOpensNewTab('twitter', 'x.com');
        inventoryPage.verifySocialLinkOpensNewTab('facebook', 'facebook.com');
        inventoryPage.verifySocialLinkOpensNewTab('linkedin','linkedin.com');
    });
});
