"Dynamic Content" Flow
Focus: Dynamic interaction and verifying specific product details.
Launch URL: [https://www.saucedemo.com/](https://www.saucedemo.com/)


UC-1 Product Details Verification:
o Login with standard_user.
o Click on a product title (parametrize this, e.g., "Sauce Labs Fleece Jacket") to go to the Product Details Page.
o Validate that the Price and Description on the Details Page match the data from the Inventory Page.
o Add the item to the cart from the Details Page.


UC-2 Footer & Social Links:
o Scroll to the footer.
o Verify that the Twitter, Facebook, and LinkedIn links exist.
o (Optional/Bonus) Verify that clicking a social link opens the correct URL in a new tab/window.


Technical Requirements:
Tool: WebDriverIO.
Browsers: Chrome, Firefox (Run in Parallel).
Pattern: Page Object Model (POM).
Locators: Mix of CSS and XPath (demonstrate knowledge of both).
Logging: Implement a custom logger (or console log) that tracks which product is being verified.
Documentation: Add a README.md explaining how to run the tests and generate the report.