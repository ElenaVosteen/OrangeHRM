import { chromium } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import 'dotenv/config';

export default async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const loginPage = new LoginPage(page);

  await loginPage.gotoLoginPage();
  await loginPage.login(process.env.USERN, process.env.PASSWORD);

  await context.storageState({ path: 'auth.json' });

  await browser.close();
};