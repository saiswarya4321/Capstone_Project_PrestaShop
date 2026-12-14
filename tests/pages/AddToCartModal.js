



const { expect } = require("@playwright/test");

class AddToCartModal {
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive");

        this.cartModal = this.shop.locator("#blockcart-modal");

        this.checkoutBtn = this.cartModal.getByRole("link", {
            name: "Proceed to checkout"
        });
    }

    async proceedToCheckout() {
        await expect(this.cartModal).toBeVisible({ timeout: 15000 });

        await expect(this.checkoutBtn).toBeVisible();

        await this.checkoutBtn.click();

        console.log("Checkout button clicked");
    }
}

module.exports = AddToCartModal;