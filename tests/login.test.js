const { expect } = require("chai");
const LoginPage = require("../pages/loginPage");
const SecureAreaPage = require("../pages/secureAreaPage");

describe("Login Scenarios", function () {
  let loginPage;

  beforeEach(async function () {
    loginPage = new LoginPage();
    await loginPage.open();
  });

  afterEach(async function () {
    await loginPage.close();
  });

  it("should login successfully with valid credentials", async function () {
    const username = "tomsmith";
    const password = "SuperSecretPassword!";

    await loginPage.login(username, password);
    const secureArea = new SecureAreaPage(loginPage.driver);
    const isDisplayed = await secureArea.isDisplayed();

    expect(isDisplayed).to.be.true;
    console.log("Successfully logged in");
  });

  it("should show error for invalid credentials", async function () {
    const username = "wronguser";
    const password = "wrongpass";

    await loginPage.login(username, password);
    const message = await loginPage.getFlashMessage();

    expect(message).to.include("Your username is invalid!");
  });
});
