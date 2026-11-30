import { test, expect } from '@playwright/test';

for (const locale of ['fr', 'en']) {
  test(`${locale}: substitution, decoding, entropy and Huffman recaps conceal corrections`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    try {
      for (const lesson of ['L44', 'L45', 'L48', 'L49']) {
        await page.goto(`http://127.0.0.1:4321/${locale}/lessons/${lesson}/`);
        const label =
          locale === 'fr'
            ? 'Afficher les corrections et critères'
            : 'Show solutions and criteria';
        const summary = page.locator('summary').filter({ hasText: label });
        await expect(summary).toHaveCount(1);
        const disclosure = summary.locator('..');
        await expect(disclosure).not.toHaveAttribute('open', '');
        await summary.focus();
        await page.keyboard.press('Enter');
        await expect(disclosure).toHaveAttribute('open', '');
        await expect(
          page.locator(`a[href="/${locale}/exercises/#chapter-04"]`),
        ).toBeVisible();
      }
    } finally {
      await context.close();
    }
  });
}
