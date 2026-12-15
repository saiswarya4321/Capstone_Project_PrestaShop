


import { test, expect } from '@playwright/test';
const captureFailureScreenshot = require('../utils/screenshots');

const HomePage = require('./pages/HomePage');
const ProductPage = require('./pages/ProductPage');
const CartPage = require('./pages/cartPage');
const AddToCartModal = require('./pages/AddToCartModal');
const CheckoutPage = require('./pages/CheckoutPage')
//const userData=require('../testData/userData.json')
const generateUserData = require('../utils/generateUserData');
const productData = require("../testData/productData.json");
const OrderConfirmationPage = require("./pages/OrderConfirmationPage");
const Subscribe = require("./pages/Subscribe")
const QuickView = require("./pages/Quickview");

test.describe('Prestashop End to End Testing', () => {

    test('Search product', async ({ page }) => {

        const productname = productData.productname;
        const userData = generateUserData();
        console.log("Generated Customer Data:", userData);

        const homePageObj = new HomePage(page);
        const productPageObj = new ProductPage(page);
        const cartModalObj = new AddToCartModal(page);
        const cartPageObj = new CartPage(page);
        const checkoutPageObj = new CheckoutPage(page);
        const orderConfirmationPageObj = new OrderConfirmationPage(page);
        const subscribeObj = new Subscribe(page);
        const quickViewObj = new QuickView(page);

        await test.step('Open PrestaShop website', async () => {
            await homePageObj.openWebsite();

            await expect(page).toHaveURL(/prestashop/);
            await homePageObj.verifyHomePage();
            // await expect(page).toHaveURL('https://wrong-url.com');

        });

        await test.step('Search and select product', async () => {

            await homePageObj.searchProduct(productname);
            await homePageObj.selectProduct();
        });

        await test.step('Verify product details and update product options', async () => {
            await productPageObj.verifyProduct();
            await productPageObj.changeProductSize();
            await productPageObj.changeProductColour();
            await productPageObj.changeQuantity();
        });

        await test.step('Add product to cart', async () => {
            await productPageObj.addToCart();
        });

        await test.step('Proceed to checkout from cart modal', async () => {
            await cartModalObj.proceedToCheckout();
        });

        await test.step('Verify cart product and click checkout', async () => {
            await cartPageObj.verifyProduct();
            await cartPageObj.checkoutClick();
        });
        await test.step('Verify checkout page and add personal data', async () => {
            await checkoutPageObj.verifyPage();
            await checkoutPageObj.enterCustomerDetails(userData);
        })
        await test.step('Order confrimation', async () => {
            await orderConfirmationPageObj.orderConfirmation()
        })
        await test.step("Subscribe to newsletter", async () => {
            await subscribeObj.subscribeClick()
        })

        await test.step("Verify Quick View", async () => {


            await quickViewObj.openQuickView();

            console.log("Step 2 completed");

            await quickViewObj.closeQuickView();

            console.log("Step 3 completed");
        });
    });
    test.afterEach(async ({ page }, testInfo) => {
        await captureFailureScreenshot(page, testInfo);
    });

});
