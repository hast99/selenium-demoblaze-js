// pages/CartPage.js
const { By, until } = require('selenium-webdriver');

class CartPage {
    constructor(driver) {
        this.driver = driver;
        
        // Locators
        this.cartNavButton = By.id('cartur');
        this.placeOrderButton = By.xpath('//button[text()="Place Order"]');
        
        // Form Locators
        this.nameInput = By.id('name');
        this.countryInput = By.id('country');
        this.cityInput = By.id('city');
        this.cardInput = By.id('card');
        this.monthInput = By.id('month');
        this.yearInput = By.id('year');
        this.purchaseButton = By.xpath('//button[text()="Purchase"]');
        
        // Success Modal Locators
        this.successMessage = By.xpath('//h2[contains(text(),"Thank you for your purchase!")]');
        this.okButton = By.xpath('//button[contains(@class, "confirm")]');
    }

    async goToCart() {
        let cartBtn = await this.driver.wait(until.elementLocated(this.cartNavButton), 5000);
        await cartBtn.click();
        await this.driver.wait(until.elementLocated(this.placeOrderButton), 5000); // Tunggu halaman cart dimuat
    }

    async fillCheckoutForm(name, country, city, card, month, year) {
        let placeOrderBtn = await this.driver.findElement(this.placeOrderButton);
        await placeOrderBtn.click();

        // Tunggu modal muncul
        let nameField = await this.driver.wait(until.elementIsVisible(this.driver.findElement(this.nameInput)), 5000);
        
        await nameField.sendKeys(name);
        await this.driver.findElement(this.countryInput).sendKeys(country);
        await this.driver.findElement(this.cityInput).sendKeys(city);
        await this.driver.findElement(this.cardInput).sendKeys(card);
        await this.driver.findElement(this.monthInput).sendKeys(month);
        await this.driver.findElement(this.yearInput).sendKeys(year);

        await this.driver.findElement(this.purchaseButton).click();
    }

    async getSuccessMessageAndClose() {
        let successEl = await this.driver.wait(until.elementLocated(this.successMessage), 5000);
        await this.driver.wait(until.elementIsVisible(successEl), 5000);
        let text = await successEl.getText();
        
        // Klik OK untuk menutup alert
        let okBtn = await this.driver.findElement(this.okButton);
        await okBtn.click();
        
        return text;
    }
}
module.exports = CartPage;