const { expect } = require("@playwright/test")
const generateUserData=require("../../utils/generateUserData")
class Subscribe {
   
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive");
        this.subscribeInput = this.shop.locator("#emailsubscription_input")
        this.subscribeButton = this.shop.getByRole('button', {
            name: 'Subscribe to our newsletter'

        });
        this.successMessage = this.shop.getByText(
            "You have successfully subscribed to this newsletter.",
            { exact: true }
        );
    }
    async subscribeClick() {
         const userData=generateUserData()
        await this.subscribeInput.fill(userData.email);
        await this.subscribeButton.click()
        await expect(this.successMessage).toBeVisible({ timeout: 15000 });

        console.log("Newsletter message:", await this.successMessage.innerText());


    }
}
module.exports = Subscribe