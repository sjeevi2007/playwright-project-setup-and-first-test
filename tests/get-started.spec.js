const { test, expect } = require('@playwright/test');

test('EventHub login page loads', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  console.log(await page.title());

  // event hub heading
  await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
  await expect(page.getByPlaceholder('you@email.com')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
});



test ('Login page smoke check', async({browser}) => {

    const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  console.log(await page.title());

  await expect(page.getByRole('textbox',{name :'password'})).toBeVisible();
  await expect(page).toHaveURL(/.*\/login/);
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  

  




});

    



