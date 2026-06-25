const { Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const HomePage = require('../pages/HomePage');
const CartPage = require('../pages/CartPage');

// Seluruh alur transaksi ini sangat krusial, jadi kita masukkan ke Smoke & Regression
describe('End-to-End Transaction Testing (Checkout Flow)', function () {
    let driver;
    let homePage;
    let cartPage;
    const testUser = 'paijo123';
    const testPass = 'paijo1234';

    before(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        homePage = new HomePage(driver);
        cartPage = new CartPage(driver);
    });

    after(async function () {
        await driver.quit();
    });

    it('Should Login first before transaction [@smoke @regression]', async function () {
        await homePage.navigate();
        await homePage.login(testUser, testPass);
        await driver.sleep(1000);
        let welcomeMsg = await homePage.getWelcomeText();
        await driver.sleep(1000);
        expect(welcomeMsg).to.include(`Welcome ${testUser}`);
        await driver.sleep(1000);
    });

    it('Should add 1 Phone (Samsung galaxy s6) to cart [@smoke @regression]', async function () {
        await homePage.navigate();
        let alertText = await homePage.selectProductByCategory(homePage.phonesCategory, 'Samsung galaxy s6');
        expect(alertText).to.equal('Product added.');
    });

    it('Should add 1 Laptop (Sony vaio i5) to cart [@smoke @regression]', async function () {
        await homePage.navigate();
        let alertText = await homePage.selectProductByCategory(homePage.laptopsCategory, 'Sony vaio i5');
        expect(alertText).to.equal('Product added.');
    });

    it('Should complete the checkout process successfully [@smoke @regression]', async function () {
        await cartPage.goToCart();
        await driver.sleep(1000);
        await cartPage.fillCheckoutForm('Hafidh', 'ID', 'Yogya', '1234', '12', '2026');
        let successText = await cartPage.getSuccessMessageAndClose();
        expect(successText).to.equal('Thank you for your purchase!');
    });
});