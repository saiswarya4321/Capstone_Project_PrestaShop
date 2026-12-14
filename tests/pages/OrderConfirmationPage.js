const { expect } = require("@playwright/test");
class OrderConfirmationPage {
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive");
        // Order confirmed
        this.orderConfirmed = this.shop.getByRole('heading', { name: 'Your order is confirmed' })
        this.emailConfirmation = this.shop.locator(".alert-success p");
    }
    async orderConfirmation() {
        //Order Confirmed

        await expect(this.orderConfirmed).toBeVisible({ timeout: 1500 })
        await expect(this.orderConfirmed).toHaveText('Your order is confirmed')
        console.log("Order confirmed", await this.orderConfirmed.innerText())
        await expect(this.emailConfirmation).toBeVisible();

        await expect(this.emailConfirmation).toContainText(
            "An email has been sent to the"
        );

        console.log("Email Confirmation:", await this.emailConfirmation.innerText());

    }
}
module.exports=OrderConfirmationPage;