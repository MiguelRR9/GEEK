import { expect, test } from '@playwright/test';

test('navegación, servicios y formulario visual', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/GEEK/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const invalidAnchors = await page.locator('a[href^="#"]').evaluateAll(links => links.filter(link => !document.getElementById(link.getAttribute('href')!.slice(1))).map(link => link.getAttribute('href')));
  expect(invalidAnchors).toEqual([]);
  await page.getByRole('button', { name: 'Conoce el área' }).first().click();
  await expect(page.getByText('Creación de ecosistema digital', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Ocultar servicios' }).click();
  await expect(page.getByText('Creación de ecosistema digital', { exact: true })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Envío disponible en una próxima etapa' })).toBeDisabled();
  await expect(page.locator('a[href="mailto:info@geek.bo"]')).toHaveCount(2);
  await page.locator('header').getByRole('link', { name: 'Conversemos' }).click();
  await expect(page).toHaveURL(/#contacto$/);
});

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`sin desbordamiento horizontal a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    if (width < 761) {
      const menu = page.getByRole('button', { name: /Abrir menú|Cerrar menú/ });
      await menu.click();
      await expect(menu).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
      await menu.click();
      await page.locator('header').getByRole('link', { name: 'Coaching', exact: true }).click();
      await expect(page).toHaveURL(/#coaching$/);
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
    }
    if (width === 390 || width === 1440) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/');
      await page.screenshot({ path: `test-results/portada-${width}.png`, animations: 'disabled' });
    }
  });
}
