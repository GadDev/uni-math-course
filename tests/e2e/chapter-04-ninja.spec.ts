import { expect, test } from '@playwright/test';

for (const locale of ['fr', 'en'] as const) {
  test(`C04 Ninja paper downloads and precise lesson references (${locale})`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 320, height: 900 });
    for (const route of ['exercises/#chapter-04', 'chapters/C04/']) {
      await page.goto(`/${locale}/${route}`);
      const section = page.locator('#chapter-04-ninja');
      await expect(section).toContainText('L43–L57');
      await expect(section).toContainText(
        locale === 'fr' ? 'en français' : 'in French',
      );
      await expect(section.locator('a[download]')).toHaveCount(2);
      for (const link of await section.locator('a[download]').all()) {
        const response = await request.get((await link.getAttribute('href'))!);
        expect(response.status()).toBe(200);
        expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
    }
    await page.goto(`/${locale}/lessons/L51/`);
    const section = page.locator('#chapter-04-ninja');
    await expect(section.locator('.ninja-selection')).toHaveCount(2);
    for (const n of [1, 3]) {
      await expect(section.locator(`a[href$="#page=${n}"]`)).toHaveCount(2);
    }
    await page.goto(`/${locale}/lessons/L57/`);
    await expect(
      page.locator('#chapter-04-ninja a[href$="#page=5"]'),
    ).toHaveCount(2);
    await page.goto(`/${locale}/lessons/L42/`);
    await expect(page.locator('#chapter-04-ninja')).toHaveCount(0);
  });
}
