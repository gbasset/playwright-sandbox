import { test, expect } from '@playwright/test';

test('First test of first page of mySass', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('heading', { name: 'Fonctionnalités' }).click();
  await page.getByText('⚡RapideInterface légère, prê').click();
  await page.pause();
  await page.getByText('PopulairePro9 €/mois✓ Tâches').click();
  await page.getByRole('button', { name: 'Choisir Pro' }).click();
  await page.getByText('ConnexionPlan sélectionné :').click();
});
test('Second test of first page of mySass', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.pause();
    
});
