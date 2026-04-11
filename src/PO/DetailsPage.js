class DetailsPage{

    addToCart(){
        const el = $('#add-to-cart')
        el.click()
    }

    async productDesc() {
        const el = $('.inventory_details_desc');
        await el.waitForDisplayed();
        return await el.getText();
    }
    
    async productPrice() {
        const el = $('.inventory_details_price');
        await el.waitForDisplayed();
        return await el.getText();
    }
}

module.exports = new DetailsPage();