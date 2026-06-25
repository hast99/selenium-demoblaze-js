const { Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const HomePage = require('../pages/HomePage');
const { generateRandomUser } = require('../helpers/utils'); // Import Helper

describe('Sign Up Testing', function () {
    let driver;
    let homePage;
    let dynamicUser;

    before(async function () {
        let options = new chrome.Options();

        driver = await new Builder()
            .forBrowser('chrome') 
            .setChromeOptions(options)
            .build();

        homePage = new HomePage(driver);
        dynamicUser = generateRandomUser();
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }

        it('Should Sign Up successfully with new credentials [@sanity @regression]', async function () {
            await homePage.navigate();
            let alertText = await homePage.signUp(dynamicUser, 'password123');
            expect(alertText).to.equal('Sign up successful.');
        });

        it('[NC] Should NOT Sign Up with existing username [@regression]', async function () {
            await homePage.navigate();
            let alertText = await homePage.signUp('paijo123', 'paijo1234');
            expect(alertText).to.equal('This user already exist.');
        });
    });
});