const { By } = require("selenium-webdriver");
const { expect } = require("chai");
const BasePage = require("../pages/basePage");

describe("Functional Flow – Add/Remove Elements", function () {
  let page;

  before(async function () {
    page = new BasePage();
    await page.openUrl("https://the-internet.herokuapp.com/add_remove_elements/");
  });

  after(async function () {
    await page.close();
  });

  it("should add and remove elements correctly", async function () {

    const addButton = By.css("button[onclick='addElement()']");

    const btn = await page.find(addButton);
    // add twice
    await btn.click();
    await btn.click(); 

    const elements = await page.findAll(By.css(".added-manually"));
    console.log(`Added ${elements.length} elements`);

   
    expect(elements.length).to.equal(2);

    // Substract one
    await elements[0].click();
    const remaining = await page.findAll(By.css(".added-manually"));
    console.log(`After substracting: ${remaining.length}`);
    expect(remaining.length).to.equal(1);
  });
});
