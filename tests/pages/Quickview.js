
const { expect } = require("@playwright/test");

class QuickView {
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive");

       
        this.firstProduct = this.shop
            .locator("section.ps-featuredproducts article.product-miniature")
            .first();

        
        this.quickViewButton = this.firstProduct.locator(
            ".product-miniature__quickview-button"
        );

        
        this.quickViewModal = this.shop.locator(".quickview__dialog");

        
        this.closeButton = this.quickViewModal.locator(
    ".quickview__header button.btn-close"
);
    }

   
    async openQuickView() {
        await this.quickViewButton.click();

        await expect(this.quickViewModal).toBeVisible({
            timeout: 30000
        });

        console.log("First product Quick View opened successfully");
    }

   async closeQuickView() {
    console.log("Closing Quick View...");

    await this.closeButton.click();

    console.log("Close button clicked");

    await expect(this.quickViewModal).toBeHidden({
        timeout: 10000
    });

    console.log("Quick View closed successfully");
}
}

module.exports = QuickView;
