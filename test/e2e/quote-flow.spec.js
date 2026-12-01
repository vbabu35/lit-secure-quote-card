import { test, expect } from '@playwright/test';

test.describe('Quote Summary Card E2E & Keyboard Accessibility', () => {
  test('allows selecting a plan and expanding details via keyboard', async ({ page }) => {
    await page.goto('http://localhost:8000/');

    const firstCard = page.locator('quote-summary-card').first();
    const selectButton = firstCard.getByRole('button', { name: 'Select Plan' });
    const detailsButton = firstCard.getByRole('button', { name: 'Coverage Details' });

    await expect(selectButton).toHaveAttribute('aria-pressed', 'false');
    await selectButton.focus();
    await page.keyboard.press('Enter');

    await expect(firstCard.getByRole('button', { name: 'Plan Selected' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await detailsButton.focus();
    await page.keyboard.press('Space');
    await expect(firstCard.getByRole('region', { name: 'Coverage breakdown' })).toBeVisible();
  });
});
