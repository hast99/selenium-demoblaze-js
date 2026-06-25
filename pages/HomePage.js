// pages/HomePage.js
const { By, until } = require('selenium-webdriver');

class HomePage {
    constructor(driver) {
        this.driver = driver;
        this.url = 'https://www.demoblaze.com/';

        // Locators
        this.signupNavButton = By.id('signin2');
        this.signupUsernameInput = By.id('sign-username');
        this.signupPasswordInput = By.id('sign-password');
        this.signupSubmitButton = By.xpath('//button[text()="Sign up"]');

        this.loginNavButton = By.id('login2');
        this.loginUsernameInput = By.id('loginusername');
        this.loginPasswordInput = By.id('loginpassword');
        this.loginSubmitButton = By.xpath('//button[text()="Log in"]');

        this.welcomeUserText = By.id('nameofuser');

        this.phonesCategory = By.xpath('//a[contains(text(),"Phone")]');
        this.laptopsCategory = By.xpath('//a[text()="Laptops"]');
        this.addToCartButton = By.xpath('//a[text()="Add to cart"]');
    }

    async navigate() {
        await this.driver.get(this.url);
        await this.driver.manage().window().maximize();
    }

    async handleAlert() {
        await this.driver.wait(until.alertIsPresent(), 5000);
        let alert = await this.driver.switchTo().alert();
        let alertText = await alert.getText();
        await alert.accept();
        return alertText;
    }

    async signUp(username, password) {
        let signupBtn = await this.driver.wait(until.elementLocated(this.signupNavButton), 5000);
        await signupBtn.click();

        let userField = await this.driver.wait(until.elementIsVisible(this.driver.findElement(this.signupUsernameInput)), 5000);
        await userField.sendKeys(username);
        await this.driver.findElement(this.signupPasswordInput).sendKeys(password);
        await this.driver.findElement(this.signupSubmitButton).click();

        return await this.handleAlert();
    }

    async login(username, password) {
        let loginBtn = await this.driver.wait(until.elementLocated(this.loginNavButton), 5000);
        await loginBtn.click();

        let userField = await this.driver.wait(until.elementIsVisible(this.driver.findElement(this.loginUsernameInput)), 5000);
        await userField.sendKeys(username);
        await this.driver.findElement(this.loginPasswordInput).sendKeys(password);
        await this.driver.findElement(this.loginSubmitButton).click();
    }

    async getWelcomeText() {
        let welcomeElement = await this.driver.wait(until.elementLocated(this.welcomeUserText), 10000);
        await this.driver.wait(until.elementIsVisible(welcomeElement), 10000);
        return await welcomeElement.getText();
    }

    async selectProductByCategory(categoryLocator, productName) {
        let categoryBtn = await this.driver.wait(until.elementLocated(categoryLocator), 5000);
        await categoryBtn.click();

        await this.driver.sleep(1500);

        let productLocator = By.xpath(`//a[contains(text(),"${productName}")]`);
        let product = await this.driver.wait(until.elementLocated(productLocator), 5000);
        await product.click();

        let addBtn = await this.driver.wait(until.elementLocated(this.addToCartButton), 5000);
        await addBtn.click();

        return await this.handleAlert();
    }
}
module.exports = HomePage;