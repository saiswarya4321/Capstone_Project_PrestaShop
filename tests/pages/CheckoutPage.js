const { expect } = require("@playwright/test");
const shippindata = require("../../testData/shippingData.json")

class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.shop = page.frameLocator("#framelive");

        //personal information section

        this.pageHeading = this.shop.getByRole('heading', { name: 'Personal Information' });
        this.questForm = this.shop.locator("#customer-form")
        this.socialTitle = this.questForm.locator("#field-id_gender_1");
        this.firstName = this.questForm.locator("#field-firstname");

        this.lastName = this.questForm.locator("#field-lastname");
        this.email = this.questForm.getByRole("textbox", {
            name: "Email",
            exact: true
        }).first();
        this.createAnAccount = this.questForm.locator("#password-form__check");
        this.password = this.questForm.locator("#field-password");
        this.birthDate = this.questForm.locator("#field-birthday")
        this.termsAndConditions = this.questForm.locator("#field-psgdpr");
        this.customerPrivacy = this.questForm.locator("#field-customer_privacy");
        this.continueBtn = this.questForm.getByRole('button', { name: "Continue" })

        //address checkout section

        this.addressTitle = this.shop.locator("h1.page-title-section");
        this.addressForm = this.shop.locator("#checkout-addresses-form");
        // this.address = this.addressForm.locator("#field-address1");
        this.company = this.shop.getByRole('textbox', { name: 'Company', exact: true });
        this.vatNumber = this.shop.getByRole('textbox', { name: 'VAT number' })
        this.address = this.shop.getByRole("textbox", {
            name: "Address",
            exact: true
        });
        this.address2 = this.shop.getByRole("textbox", { name: 'Address Complement', exact: true })
        this.postalCode = this.shop.getByRole("textbox", {
            name: "Zip/Postal Code",
            exact: true
        });

        this.city = this.shop.getByRole("textbox", {
            name: "City",
            exact: true
        });

        this.country = this.shop.getByRole("combobox", {
            name: "Country"
        });

        this.phone = this.shop.getByRole("textbox", {
            name: "Phone"
        });



        this.state = this.shop.locator("#field-id_state");

        this.addressContinueBtn = this.shop.getByRole("button", {
            name: "Continue",
            exact: true
        }).last();


        //Shipping method section
        this.shippingMethodSection = this.shop.locator("#checkout-delivery-step");
        this.shippingHeading = this.shippingMethodSection.getByRole('heading', { name: 'Shipping Method' });
        this.comment = this.shippingMethodSection.locator("#delivery_message");
        this.totalValue = this.shop.locator(
            ".cart-summary__total .cart-summary__value"
        );
        this.continueToPaymentBtn = this.shippingMethodSection.getByRole('button', { name: 'Continue to Payment' })

        //checkout payment section

        this.paymentSection = this.shop.locator("#checkout-payment-step");
        this.paymentHeading = this.paymentSection.getByRole('heading', { name: 'Payment' });
        this.cashOnDelivery = this.paymentSection.getByRole("radio", {
            name: "Pay by Cash on Delivery"
        });

        this.agreeCheck = this.paymentSection.getByRole("checkbox", {
            name: /I agree to the terms of service/
        });
        this.placeOrderButton = this.paymentSection.getByRole('button', { name: 'Place Order', exact: true })

       

    }



    async verifyPage() {
        await expect(this.pageHeading).toHaveText('Personal Information')
        console.log('heading:', await this.pageHeading.innerText())
    }
    async enterCustomerDetails(userData) {
        //personal information section
        await this.socialTitle.click();
        await this.firstName.fill(userData.firstName);
        await this.lastName.fill(userData.lastName);
        await this.email.fill(userData.email);
        await this.createAnAccount.check();
        await this.password.fill(userData.password)
        await this.birthDate.fill(userData.birthDate);
        await this.termsAndConditions.check();
        await this.customerPrivacy.check();
        await this.continueBtn.click()
        console.log("section 1 completed")

        //Address checkout section

        await expect(this.addressTitle).toBeVisible({ timeout: 15000 });
        await expect(this.addressTitle).toHaveText("Addresses");

        console.log("Address Heading:", await this.addressTitle.innerText());

        await this.company.fill(userData.company)
        await this.vatNumber.fill(userData.vatNumber)

        await this.address.fill(userData.address);
        await this.address2.fill(userData.address2)
        await this.postalCode.fill(userData.postcode);
        await this.city.fill(userData.city);


        await this.country.selectOption({ label: userData.country });

        console.log("Selected Country:", userData.country);


        await this.page.waitForTimeout(1000);


        const stateCount = await this.state.count();

        if (stateCount > 0 && await this.state.isVisible()) {
            await this.state.selectOption({ label: userData.state });
            console.log("Selected State:", userData.state);
        } else {
            console.log("State dropdown is not available for this country");
        }

        await this.phone.fill(userData.phone);

        await this.addressContinueBtn.click();

        console.log("Address section completed");

        //Shipping method section

        await expect(this.shippingHeading).toBeVisible({ timeout: 2000 })
        await expect(this.shippingHeading).toHaveText('Shipping Method')
        await this.comment.fill(shippindata.comment);
        const total = await this.totalValue.innerText();

        console.log("Total Amount:", total);
        await this.continueToPaymentBtn.click()
        console.log("Shipping section completed")


        await expect(this.paymentHeading).toBeVisible({ timeout: 2000 })
        await expect(this.paymentHeading).toContainText('Payment');
        console.log("Payment heading", await this.paymentHeading.innerText());
        await this.cashOnDelivery.check();
        await this.agreeCheck.check();
        await expect(this.placeOrderButton).toBeEnabled();
        await this.placeOrderButton.click();
        await this.page.waitForTimeout(3000);

        console.log("Current URL:", this.page.url());

        console.log(
            "Current Page Content:",
            await this.shop.locator("body").innerText()
        );
        console.log("Payment section completed")

    }
}
module.exports = CheckoutPage