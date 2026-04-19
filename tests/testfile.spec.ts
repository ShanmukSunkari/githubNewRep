import test from "@playwright/test"


test.describe.serial(`Test grouping`,async () => {    



test("Learn test annotation test.skip", async ({ page }) => {
    test.setTimeout(5000)
    await page.goto('http://leaftaps.com/opentaps/control/main');
    await page.locator(`//input[@id="username"]`).fill("demosalesmanager");
    await page.locator(`//input[@id="password"]`).fill("crmsfa");
    await page.locator(`//input[@class="decorativeSubmit"]`).click({timeout:3000}); // action timeout
    await page.locator(`//a[contains(text(),"CRM")]`).click();


})
}

)
