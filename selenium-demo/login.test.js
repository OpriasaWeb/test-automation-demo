const { Builder, By, until } = require('selenium-webdriver');

async function loginTest() {
  let driver = await new Builder().forBrowser('MicrosoftEdge').build();

  try {
    // Navigate to demo site
    await driver.get('https://the-internet.herokuapp.com/login');

    // Enter credentials - login
    await driver.findElement(By.id('username')).sendKeys('tomsmith');
    await driver.findElement(By.id('password')).sendKeys('SuperSecretPassword!');
    await driver.findElement(By.css('button[type="submit"]')).click();

    // Wait and verify
    await driver.wait(until.elementLocated(By.css('.flash.success')), 5000);
    let messageLogin = await driver.findElement(By.css('.flash.success')).getText();

    if (messageLogin.includes('You logged into a secure area!')) {
      console.log('Login test passed!');
    } else {
      console.log('Login test failed.');
    }

    // =============================================

    // Logout
    await driver.findElement(By.css('.icon-2x.icon-signout')).click();

    // Wait and verify - logout
    await driver.wait(until.elementLocated(By.css('.flash.success')), 5000);
    let messageLogout = await driver.findElement(By.css('.flash.success')).getText();

    if (messageLogout.includes('You logged out of the secure area!')) {
      console.log('Logout test passed!');
    } else {
      console.log('Logout test failed.');
    }

    // Wait for username field to appear again
    await driver.wait(until.elementLocated(By.id('username')), 5000);

    let usernameFieldDisplayed = await driver.findElement(By.id('username')).isDisplayed();

    if (usernameFieldDisplayed) {
      console.log('Successfully redirected to Login Page.');
    } else {
      console.log('Login Page not displayed.');
    }

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await driver.quit();
    console.log('Browser closed.');
  }
}

loginTest();