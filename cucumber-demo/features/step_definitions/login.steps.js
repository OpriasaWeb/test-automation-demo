const { Given, When, Then, After } = require('@cucumber/cucumber');
const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

let driver;

Given('I open the login page', async function () {
  driver = await new Builder().forBrowser('MicrosoftEdge').build();
  await driver.get('https://the-internet.herokuapp.com/login');
});

When('I enter valid username and password', async function () {
  await driver.findElement(By.id('username')).sendKeys('tomsmith');
  await driver.findElement(By.id('password')).sendKeys('SuperSecretPassword!');
  await driver.findElement(By.css('button[type="submit"]')).click();
});

When('I enter invalid username and password', async function () {
  await driver.findElement(By.id('username')).sendKeys('wronguser');
  await driver.findElement(By.id('password')).sendKeys('wrongpass');
  await driver.findElement(By.css('button[type="submit"]')).click();
});

Then('I should see a success message', async function () {
  await driver.wait(until.elementLocated(By.css('.flash.success')), 5000);
  let msg = await driver.findElement(By.css('.flash.success')).getText();
  assert.ok(msg.includes('You logged into a secure area!'), 'Success message not found');
  console.log('Passed - SUCCESS message verified');
});

Then('I should see an error message', async function () {
  await driver.wait(until.elementLocated(By.css('.flash.error')), 5000);
  let msg = await driver.findElement(By.css('.flash.error')).getText();
  assert.ok(msg.includes('Your username is invalid!'), 'Error message not found');
  console.log('Passed - ERROR message verified');
});

After(async function () {
  if (driver) await driver.quit();
});