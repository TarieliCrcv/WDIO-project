class InventoryPage {
  get footer() { return $('.footer')};

  async productDetails(name) {
    const productContainer = $(`//div[contains(@class, 'inventory_item') and .//div[contains(@class, 'inventory_item_name') and contains(text(), '${name}')]]`);
    const description = await productContainer.$('.inventory_item_desc').getText();
    const price = await productContainer.$('.inventory_item_price').getText();
    return {price, description};
  }

  async clickOnProductTitle(name) {
    const el = $(`//div[contains(@class, 'inventory_item')]//div[contains(@class, 'inventory_item_name') and normalize-space(text())='${name}']`);
    await el.waitForClickable();
    await el.click();
  }
  
  async verifySocialsExist() {
    const footer = await this.footer;
    const twitter = await footer.$('.social_twitter');
    const facebook = await footer.$('.social_facebook');
    const linkedin = await footer.$('.social_linkedin');
    expect(twitter).toBeExisting();
    expect(facebook).toBeExisting();
    expect(linkedin).toBeExisting();
  }

  async clickSocialLink(selector) {
    const footer = await this.footer;
    const link = await footer.$(`social_${selector}`);
    await link.click();
    return link;
  }

  async verifySocialLinkOpensNewTab(social, expectedUrl) {
    await this.scrollToFooter();
    const originalWindow = await browser.getWindowHandle();
    await this.clickSocialLink(social);
    await browser.pause(3000);
    const handles = await browser.getWindowHandles();
    expect(handles.length).toBeGreaterThan(1);
    const newWindow = handles.find(handle => handle !== originalWindow);
    expect(newWindow).toBeDefined();
    await browser.switchToWindow(newWindow);
    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain(expectedUrl);
    await browser.closeWindow();
    await browser.switchToWindow(originalWindow);
  };
};

module.exports = new InventoryPage();