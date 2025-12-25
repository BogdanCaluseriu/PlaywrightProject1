const { By } = require("selenium-webdriver");
const BasePage = require("./basePage");

class LoginPage extends BasePage {
  constructor() {
    super();
    this.url = "https://the-internet.herokuapp.com/login";
    this.usernameInput = By.id("username");
    this.passwordInput = By.id("password");
    this.loginButton = By.css("button[type='submit']");
    this.flashMessage = By.id("flash");
  }

  async open() {
    await this.openUrl(this.url);
  }

  async login(username, password) {
    const userField = await this.find(this.usernameInput);
    await userField.clear();
    await userField.sendKeys(username);

    const passField = await this.find(this.passwordInput);
    await passField.clear();
    await passField.sendKeys(password);

    const loginBtn = await this.find(this.loginButton);
    await loginBtn.click();
  }

  async getFlashMessage() {
    const flash = await this.find(this.flashMessage);
    return await flash.getText();
  }
}

module.exports = LoginPage;
