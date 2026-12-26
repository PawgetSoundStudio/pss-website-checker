import { test, expect } from '@playwright/test';

test('Add white vinyl sticker to cart', async ({ page }) => {
  await page.goto('https://pawgetsound.studio/products/custom-vinyl-sticker');
  await page.getByRole('button', { name: '2.5"' }).click();
  await page.getByRole('button', { name: '500' }).click();
  const expectedPrice = (await page.getByText("Total: $").innerText()).replace("Total: $", "");

  // Check that before image upload the add button isn't present
  await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(0);

  // Upload art
  const fileChooserPromise = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Upload artwork' }).click();
  const fileChooser = await fileChooserPromise;
  await fileChooser.setFiles('resources/test.png');
  // Wait for successful upload, message and image embed
  await expect(page.getByRole('button', { name: 'Upload artwork' }).filter({ has: page.getByText('Artwork uploaded')})).toHaveCount(1, { timeout: 30000 });
  await expect(page.getByRole('button', { name: 'Upload artwork' }).filter({ has: page.locator('img')})).toHaveCount(1);

  await page.getByRole('checkbox', { name: 'I own the rights to use and' }).check();
  const expectedSocial = "testSocial";
  await page.getByRole('textbox', { name: 'Social Media Handle' }).click();
  await page.getByRole('textbox', { name: 'Social Media Handle' }).fill(expectedSocial);
  const expectedArtist = "testArtist";
  await page.getByRole('textbox', { name: 'Sticker artist handle' }).click();
  await page.getByRole('textbox', { name: 'Sticker artist handle' }).fill(expectedArtist);
  
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.waitForURL("https://pawgetsound.studio/cart");

  // Confirm product in cart (price, count, size, image, socials)
  await expect(page.getByTestId('cart-total-value')).toContainText(expectedPrice);
  await expect(page.getByText(`Sticker Count: 500`)).toHaveCount(1);
  await expect(page.getByText(`Width: 2.5`)).toHaveCount(1);
  await expect(page.getByText(`Height: 2.5`)).toHaveCount(1);
  await expect(page.getByText("Upload Sticker Image:")).toHaveCount(1);
  await expect(page.getByText(`Social Media Handle: ${expectedSocial}`)).toHaveCount(1);
  await expect(page.getByText(`Sticker Artist Handle: ${expectedArtist}`)).toHaveCount(1);
});