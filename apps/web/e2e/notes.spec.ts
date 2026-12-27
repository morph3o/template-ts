import { expect, test } from '@playwright/test';

test('the app reports a healthy API with the database up', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('health')).toHaveText('API: ok (db up)');
});

test('a user can add a note and it survives a reload', async ({ page }) => {
  const title = `Nota e2e ${Date.now()}`;
  await page.goto('/');
  await page.getByLabel('Nueva nota').fill(title);
  await page.getByRole('button', { name: 'Agregar' }).click();
  await expect(page.getByRole('list', { name: 'Notas' })).toContainText(title);

  await page.reload();
  await expect(page.getByRole('list', { name: 'Notas' })).toContainText(title);
});
