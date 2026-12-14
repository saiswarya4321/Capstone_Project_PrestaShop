const { test, expect } = require("@playwright/test")
class HomePage {
    constructor(page) {
        this.page = page;

        this.shop = page.frameLocator('iframe').first();

        this.searchBox = this.shop.locator('#ps_searchbar_input');
        this.productList = this.shop.locator('article.product-miniature')
        this.productLink = this.productList.first().locator('.product-miniature__title')
    }

    async openWebsite() {
        await this.page.goto('/');

        await this.page.locator('iframe').first()
            .waitFor({
                state: 'attached',
                timeout: 30000
            });
        await this.searchBox.waitFor({
            state: 'visible',
            timeout: 60000
        });

    }
    async verifyHomePage() {

        await this.searchBox.isVisible();

    }
   
    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter');
        await this.productList.first().waitFor({
            state: 'visible',
            timeout: 30000
        });

        console.log('Product search successful:', productName);
    }
    async selectProduct() {
        await expect(this.productLink.first()).toBeVisible({ timeout: 3000 })
        await this.productLink.click()
        console.log('Product selected successfully');
    }

}

module.exports = HomePage;
