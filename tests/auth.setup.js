// auth.setup.js
const { LoginPage } = require('../pages/LoginPage');
const { chromium } = require('@playwright/test');

// read the username and password from .env file
require('dotenv').config();

const username  = process.env.USERN;
const password  = process.env.PASSWORD;

module.exports = async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // go to the login page
  const login = new LoginPage(page);

  await login.gotoLoginPage();
  await login.login(username, password);
  await page.waitForTimeout(2000);

  // waiting while the element in open page
  await page.waitForSelector('//h6[text()="Dashboard"]');

  // save state in the file auth.json
  await context.storageState({ path: 'auth.json' });
  await browser.close();

};