const { Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const HomePage = require('../pages/HomePage');

describe('Login Testing', function () {
    let driver;
    let homePage;
    const testUser = 'paijo123';
    const testPass = 'paijo1234';

    before(async function () {
        driver = await new Builder().forBrowser('chrome').build();
        homePage = new HomePage(driver);
    });

    after(async function () {
        await driver.quit();
    });

    it('[NC] Should NOT login with UNREGISTERED username [@regression]', async function () {
        await homePage.navigate();
        await homePage.login('user_acak_99', 'password123');
        let alertText = await homePage.handleAlert();
        expect(alertText).to.equal('User does not exist.');
    });

    it('[NC] Should NOT login with WRONG password [@regression]', async function () {
        await homePage.navigate();
        await homePage.login(testUser, 'salahpassword');
        let alertText = await homePage.handleAlert();
        expect(alertText).to.equal('Wrong password.');
    });

    // Sukses Login masuk ke semua suite karena ini fitur inti
    it('Should Login successfully with VALID credentials [@smoke @sanity @regression]', async function () {
        await homePage.navigate();
        await homePage.login(testUser, testPass);
        await driver.sleep(1000);
        let welcomeMsg = await homePage.getWelcomeText();
        await driver.sleep(1000);
        expect(welcomeMsg).to.include(`Welcome ${testUser}`);
        await driver.sleep(1000);
    });
});