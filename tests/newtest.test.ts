import {test, expect} from '@playwright/test';

test('mtFirstTest', async ({page}) => {
  await page.goto('https://www.react.com');
  await page.pause();
  await expect(page).toHaveTitle('React');

 const learnReact = page.getByLabel('Learn React');
 await expect(learnReact).toBeVisible();
 await expect(learnReact).toHaveAttribute('href', '/learn');
 await learnReact.click();


});