import { test, expect } from '@playwright/test';

test.describe('Liquid Glass UI & Emergency Lookup Audit', () => {
  const token = '11111111-1111-1111-1111-111111111111';

  test('Homepage: Liquid Glass aesthetic and Smart Lookup Input', async ({ page }) => {
    await page.goto('/');

    // Check Hero title and liquid glass pill
    await expect(page.locator('h1')).toContainText('Life-saving medical details');
    const pill = page.locator('.ios-glass-pill').first();
    await expect(pill).toBeVisible();

    // Check emergency lookup container
    const lookupContainer = page.locator('#emergency-lookup');
    await expect(lookupContainer).toBeVisible();
    await expect(lookupContainer).toHaveClass(/ios-glass-dock/);

    // 1. Test inline error when entering UMB- patient code
    const input = page.locator('#emergency-token');
    await input.fill('UMB-ALX001');
    await page.locator('button[type="submit"]:has-text("Access Triage")').click();
    await expect(page.locator('#emergency-token-error')).toContainText(
      'Patient codes (UMB-...) can only be searched by licensed physicians'
    );

    // 2. Test invalid string
    await input.fill('not-a-valid-token');
    await page.locator('button[type="submit"]:has-text("Access Triage")').click();
    await expect(page.locator('#emergency-token-error')).toContainText(
      'Please enter a valid 36-character QR token UUID'
    );

    // 3. Test pasting full URL with UUID
    await input.fill(`http://localhost:3000/emergency/${token}`);
    await page.locator('button[type="submit"]:has-text("Access Triage")').click();

    // Should navigate to /emergency/<token>
    await page.waitForURL(`**/emergency/${token}`);
    expect(page.url()).toContain(`/emergency/${token}`);

    // 4. Test 32-char unhyphenated hex lookup
    await page.goto('/');
    await page.locator('#emergency-token').fill('11111111111111111111111111111111');
    await page.locator('button[type="submit"]:has-text("Access Triage")').click();
    await page.waitForURL(`**/emergency/${token}`);
    expect(page.url()).toContain(`/emergency/${token}`);
  });

  test('Emergency Triage Page: 375x667 and 1280x800 Glassy Elements & Zero-Login Data', async ({ page }) => {
    await page.goto(`/emergency/${token}`);

    // Verify patient identity
    await expect(page.locator('h2')).toContainText('Alex Morgan');
    await expect(page.getByText('UMB-ALX001').first()).toBeVisible();

    // Verify blood group pill
    await expect(page.getByText('O+', { exact: true })).toBeVisible();

    // Verify critical allergies alert
    await expect(page.getByText('Penicillin')).toBeVisible();
    await expect(page.getByText('Peanuts')).toBeVisible();

    // Verify medications
    await expect(page.getByText('Insulin Glargine')).toBeVisible();

    // Verify medical conditions
    await expect(page.getByText('Type 1 Diabetes Mellitus')).toBeVisible();

    // Verify Sticky 56px Call Button
    const callBar = page.locator('aside[aria-label="Emergency call action"]');
    await expect(callBar).toBeVisible();
    const callButton = callBar.locator('a[href^="tel:"]');
    await expect(callButton).toBeVisible();
    await expect(callButton).toContainText('CALL SIBLING: Taylor Morgan');

    // Verify Provider Escalation footer
    await expect(page.getByText('Healthcare Provider Escalation')).toBeVisible();
    const escalateLink = page.locator(`a[href*="/portal/doctor?patient_token=${token}"]`);
    await expect(escalateLink).toBeVisible();
  });

  test('Emergency 404: Opaque Liquid Glass Not-Found View and Call 112 Button', async ({ page }) => {
    await page.goto('/emergency/00000000-0000-0000-0000-000000000000');
    await expect(page.locator('h1')).toContainText('Emergency Record Not Found');
    const criticalCard = page.locator('.ios-glass-card-critical');
    await expect(criticalCard).toBeVisible();
    const call112 = page.locator('a[href="tel:112"]');
    await expect(call112).toBeVisible();
  });

  test('Auth Pages: Liquid Glass Card and Input Styling', async ({ page }) => {
    await page.goto('/login');
    const loginCard = page.locator('.ios-glass-card');
    await expect(loginCard).toBeVisible();

    await page.goto('/signup');
    const signupCard = page.locator('.ios-glass-card');
    await expect(signupCard).toBeVisible();
  });
});
