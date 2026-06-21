import { test, expect } from '@playwright/test';


test('First test of first page of mySass', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('heading', { name: 'Fonctionnalités' }).click();
  await page.getByText('⚡RapideInterface légère, prê').click();
  await page.getByText('PopulairePro9 €/mois✓ Tâches').click();
  await page.getByRole('button', { name: 'Choisir Pro' }).click();
  await page.getByText('ConnexionPlan sélectionné :').click();
});
test('Click on the login button and connect', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.getByRole('button', { name: 'Se connecter' }).click();
    await page.getByLabel('Email').fill('test@test.com');
    await page.getByRole('button', { name: 'Se connecter' }).click();
    await page.pause();
    await page.getByText('test@test.com').click();
});

test('User is connected', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await page.getByLabel('Email').fill('test@test.com');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.getByText('Tableau de bord')).toBeVisible();
});
