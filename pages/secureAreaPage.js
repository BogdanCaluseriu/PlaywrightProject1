const { By } = require("selenium-webdriver");
const BasePage = require("./basePage");

class SecureAreaPage extends BasePage {
  constructor(driver) {
    super();
    this.driver = driver;
    this.successBanner = By.css(".flash.success");
  }

  async isDisplayed() {
    try {
      const banner = await this.find(this.successBanner);
      return await banner.isDisplayed();
    } catch {
      return false;
    }
  }
}

module.exports = SecureAreaPage;
