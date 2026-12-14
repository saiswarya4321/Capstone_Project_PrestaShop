
const { expect } = require("@playwright/test");

class CartPage {
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive");

        this.cartHeading = this.shop.getByRole("heading", {
            name: "Shopping Cart"
        });


        this.productName = this.shop.locator(
            ".product-line__title:not(.product-line__item)"
        );

        this.cartList = this.shop.getByRole("list", {
            name: "Products in cart"
        });

        this.quantity = this.cartList.getByRole("textbox", {
            name: "Change quantity of Hummingbird printed t-shirt"
        });


        this.orderSummary = this.shop
            .getByRole("heading", { name: "Order summary" })
            .locator("..");

        this.cartCheckout = this.orderSummary.getByRole("link", {
            name: "Proceed to checkout"
        });

        this.cartButton = this.shop.locator(
            '.ps-shoppingcart a[href*="cart?action=show"]'
        );
    }


    async verifyProduct() {
        await expect(this.cartHeading).toBeVisible();

        await expect(this.productName).toHaveText(
            "Hummingbird printed t-shirt"
        );

        await expect(this.quantity).toHaveValue("2");

        console.log("Product:", await this.productName.innerText());
        console.log("Cart quantity:", await this.quantity.inputValue());

        console.log("Product verified successfully");
    }

    async checkoutClick() {
        await expect(this.cartCheckout).toBeVisible({
            timeout: 15000
        });

        await this.cartCheckout.click();

        console.log("Cart checkout clicked");
    }
}

module.exports = CartPage;

