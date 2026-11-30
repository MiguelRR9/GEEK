import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const catalog = JSON.parse(readFileSync(new URL('../src/data/catalog.json', import.meta.url), 'utf8').replace(/^\uFEFF/, '')) as { id: string; descripcion_larga: string; servicios_ofrecidos: string[] }[];
const originalReviews = JSON.parse(readFileSync(new URL('../src/data/reviews.json', import.meta.url), 'utf8').replace(/^\uFEFF/, '')) as { name: string; text: string }[];

test('secciones completas, recursos oficiales y sin errores de ejecución', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  for (const id of ['servicios', 'nosotros', 'canal-digital', 'coaching', 'resenas', 'agenda', 'cotizacion', 'contacto']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  const assets = await page.locator('img').evaluateAll(images => [...new Set(images.map(image => image.getAttribute('src')!))]);
  for (const asset of assets) {
    const response = await request.get(asset);
    expect(response.ok(), asset).toBeTruthy();
    expect(response.headers()['content-type'], asset).toMatch(/^image\//);
  }
  await expect(page.locator('.brand__logo')).toHaveCount(2);
  expect(errors).toEqual([]);
});

test('conserva los cinco detalles del catálogo y los testimonios completos', async ({ page }) => {
  await page.goto('/');
  for (const item of catalog) {
    const card = page.locator(`#area-${item.id}`);
    await card.getByRole('button', { name: 'Conoce el área' }).click();
    await expect(card.getByText(item.descripcion_larga, { exact: true })).toBeVisible();
    for (const activity of item.servicios_ofrecidos) {
      await expect(card.getByText(activity, { exact: true })).toBeVisible();
    }
  }
  for (const review of originalReviews) {
    const card = page.locator('.review-card').filter({ has: page.getByRole('heading', { name: review.name, exact: true }) });
    await card.getByRole('button', { name: 'Mostrar testimonio completo' }).click();
    await expect(card.locator('blockquote')).toHaveText(review.text);
  }
});

test('cotización sincronizada, sin duplicados y mensaje manual sin envío', async ({ page }) => {
  const mutations: string[] = [];
  page.on('request', request => { if (request.method() !== 'GET') mutations.push(request.url()); });
  await page.goto('/');
  const card = page.locator('#area-redes-sociales');
  await card.getByRole('button', { name: 'Añadir a cotización' }).click();
  await expect(page.locator('header').getByRole('link', { name: 'Cotización: 1 servicios' })).toBeVisible();
  const quote = page.locator('#cotizacion');
  await expect(quote.locator('.quote-list li')).toHaveCount(1);
  await quote.getByLabel('Nombre completo *', { exact: true }).fill('Persona de prueba');
  await quote.getByRole('radio', { name: 'Correo electrónico', exact: true }).check();
  await quote.getByLabel('Correo electrónico *', { exact: true }).fill('prueba@example.com');
  await quote.getByRole('checkbox', { name: /Autorizo a GEEK/ }).check();
  await quote.getByRole('button', { name: 'Preparar mensaje' }).click();
  await expect(quote.getByRole('link', { name: 'Abrir aplicación de correo' })).toHaveAttribute('href', /^mailto:info@geek\.bo\?/);
  await expect(quote.getByRole('status')).toContainText('No se ha enviado');
  await quote.getByLabel('Nombre completo *', { exact: true }).fill('Otro borrador');
  await expect(quote.getByRole('status')).toHaveCount(0);
  await quote.getByRole('button', { name: 'Preparar mensaje' }).click();
  await expect(quote.getByRole('status')).toBeVisible();
  await quote.getByRole('button', { name: 'Quitar Redes Sociales' }).click();
  await expect(quote.getByRole('status')).toHaveCount(0);
  await expect(quote.getByRole('button', { name: 'Preparar mensaje' })).toBeDisabled();
  await quote.getByRole('checkbox', { name: 'Tecnología', exact: true }).check();
  await quote.getByRole('checkbox', { name: 'Gestión Comercial', exact: true }).check();
  await expect(quote.locator('.quote-list li')).toHaveCount(2);
  await quote.getByRole('button', { name: 'Vaciar lista' }).click();
  await expect(quote.getByText('Tu lista de cotización está vacía.', { exact: true })).toBeVisible();
  expect(mutations).toEqual([]);
});

test('agenda permite preferencia, cambio de mes y canal WhatsApp sin reservar', async ({ page }) => {
  await page.goto('/');
  const agenda = page.locator('#agenda');
  await expect(agenda.getByRole('button', { name: 'Mes anterior' })).toBeDisabled();
  await agenda.getByRole('button', { name: 'Mes siguiente' }).click();
  const day = agenda.getByRole('button', { name: /^Elegir / }).first();
  await day.click();
  await expect(day).toHaveAttribute('aria-pressed', 'true');
  await agenda.getByRole('combobox', { name: /^Servicio o motivo de interés/ }).selectOption({ label: 'Tecnología' });
  await agenda.getByLabel('Nombre completo *', { exact: true }).fill('Persona de prueba');
  await agenda.getByLabel('WhatsApp o teléfono *', { exact: true }).fill('+59170000000');
  await agenda.getByLabel(/^Hora preferida/).fill('10:30');
  await agenda.getByRole('checkbox', { name: /Autorizo a GEEK/ }).check();
  await agenda.getByRole('button', { name: 'Preparar mensaje' }).click();
  const link = agenda.getByRole('link', { name: 'Abrir WhatsApp con el mensaje' });
  await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\/59167540115\?text=/);
  const text = decodeURIComponent((await link.getAttribute('href'))!);
  expect(text).toContain('Tecnología');
  expect(text).toContain('10:30 (Bolivia, GMT-4)');
  await agenda.getByRole('button', { name: 'Cambiar selección' }).click();
  await expect(agenda.getByLabel('Nombre completo *', { exact: true })).toHaveValue('Persona de prueba');
  await expect(agenda.getByRole('button', { name: 'Preparar mensaje' })).toBeDisabled();
  await expect(agenda.getByRole('status')).toHaveCount(0);
});

test('reseña se previsualiza localmente sin publicar ni enviar archivos', async ({ page }) => {
  const mutations: string[] = [];
  page.on('request', request => { if (request.method() !== 'GET') mutations.push(request.url()); });
  await page.goto('/');
  const form = page.locator('#compartir-experiencia');
  await form.getByLabel('Nombre *', { exact: true }).fill('Persona de prueba');
  await form.getByLabel('Rol en la empresa / negocio *', { exact: true }).fill('Revisión de presentación');
  await form.getByLabel(/^Foto de perfil/).setInputFiles({ name: 'prueba.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a7VQAAAAASUVORK5CYII=', 'base64') });
  await form.getByRole('radio', { name: '5 estrellas', exact: true }).check();
  await form.getByLabel(/^Tu reseña/).fill('Texto de prueba para comprobar únicamente la vista previa local.');
  await form.getByRole('radio', { name: 'Correo electrónico', exact: true }).check();
  await form.getByLabel('Correo electrónico *', { exact: true }).fill('prueba@example.com');
  await form.getByRole('checkbox', { name: /Autorizo a GEEK/ }).check();
  await form.getByRole('button', { name: 'Revisar borrador' }).click();
  await expect(form.getByRole('status')).toContainText('Borrador local · Sin publicar');
  await expect(page.locator('.review-card')).toHaveCount(3);
  expect(mutations).toEqual([]);
});

test('calendario usa la fecha de Bolivia aunque UTC ya sea el día siguiente', async ({ page }) => {
  await page.clock.install({ time: new Date('2027-01-01T02:30:00Z') });
  await page.goto('/');
  const calendar = page.locator('.calendar');
  await expect(calendar.getByRole('heading')).toHaveText('diciembre de 2026');
  await expect(calendar.getByRole('button', { name: 'Elegir 2026-12-30' })).toBeDisabled();
  await expect(calendar.getByRole('button', { name: 'Elegir 2026-12-31' })).toBeEnabled();
  await calendar.getByRole('button', { name: 'Mes siguiente' }).click();
  await expect(calendar.getByRole('heading')).toHaveText('enero de 2027');
});

for (const width of [390, 1440]) {
  test(`revisión visual por secciones a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach(image => { image.loading = 'eager'; });
      await Promise.all(images.map(image => image.decode()));
    });
    for (const id of ['servicios', 'resenas', 'agenda', 'cotizacion', 'contacto']) {
      const section = page.locator(`#${id}`);
      await section.screenshot({ path: `test-results/${id}-${width}.png`, animations: 'disabled', style: '.header, .skip-link { visibility: hidden !important; }' });
    }
  });
}
