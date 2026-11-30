import { test, expect } from '@playwright/test';

for (const locale of ['fr', 'en']) {
  test(`${locale}: advanced proof practice requires revealing corrections`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    try {
      for (const lesson of ['L50', 'L51', 'L52', 'L53', 'L54']) {
        await page.goto(`http://127.0.0.1:4321/${locale}/lessons/${lesson}/`);
        const label =
          locale === 'fr' ? 'Solutions justifiées' : 'Justified solutions';
        await expect(
          page.getByText(
            locale === 'fr' ? 'Travail sans aide.' : 'Unaided work.',
            { exact: true },
          ),
        ).toBeVisible();
        const summary = page.locator('summary').filter({ hasText: label });
        await expect(summary).toHaveCount(1);
        const disclosure = summary.locator('..');
        await expect(disclosure).not.toHaveAttribute('open', '');
        await summary.focus();
        await page.keyboard.press('Enter');
        await expect(disclosure).toHaveAttribute('open', '');
      }
    } finally {
      await context.close();
    }
  });
}
