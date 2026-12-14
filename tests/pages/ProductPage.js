const { test, expect } = require("@playwright/test")
class ProductPage {
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive")
        this.productName = this.shop.locator(".product__name");
        this.productPrice = this.shop.locator(".product__price");
        this.productSize = this.shop.locator("#input_1_1");
        // this.productColour = this.shop.locator("#input_2_11_1")
        this.productColour = this.shop.locator("#input_2_11_1");
        this.productColourLabel = this.shop.locator("#label_2_11_1");
        this.incrementButtton = this.shop.locator("#increment_button_1")
        this.addToCartButton = this.shop.getByRole('button', { name: 'Add to cart' })
        this.cartModal = this.shop.locator("#blockcart-modal");

        this.checkoutBtn = this.shop.locator(
            '#blockcart-modal a.btn-primary'
        );
        this.frame = page.frameLocator("#framelive");

    }
    async verifyProduct() {
        await expect(this.productName).toBeVisible()
        console.log('Product', await this.productName.innerText())
        await expect(this.productPrice).toBeVisible()
        console.log('Product Price', await this.productPrice.innerText())
    }
    async changeProductSize() {
        await this.productSize.selectOption({ label: "L" });

        console.log(await this.productSize.inputValue());
    }
    async changeProductColour() {
        const whiteColor = this.shop.getByRole("radio", {
            name: "Color - White"
        });

        await whiteColor.check();

        await expect(whiteColor).toBeChecked();

        console.log("White colour selected successfully");
    }
    async changeQuantity() {
        await this.incrementButtton.click()
    }


    async addToCart() {
        await expect(this.addToCartButton).toBeVisible();

        await this.addToCartButton.click();
        console.log("cart button clicked")


    }

}
module.exports = ProductPage


