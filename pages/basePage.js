const { Builder, By, until } = require("selenium-webdriver");

class BasePage {
  constructor() {
    this.driver = new Builder().forBrowser("chrome").build();
    this.timeout = 5000;
  }

  async openUrl(url) {
    await this.driver.get(url);
  }

  async find(locator) {
    await this.driver.wait(until.elementLocated(locator), this.timeout);
    return await this.driver.findElement(locator);
  }

  async findAll(locator) {
    await this.driver.wait(until.elementsLocated(locator), this.timeout);
    return await this.driver.findElements(locator);
  }

  async close() {
    await this.driver.quit();
  }
}

module.exports = BasePage;
