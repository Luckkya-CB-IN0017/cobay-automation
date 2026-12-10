import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.use({ storageState: { cookies: [], origins: [] } });

test('wrong password shows an error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'wrong-password');
  await login.expectError('do not match');
});

test('valid login opens the inventory', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(process.env.TEST_USER!, process.env.TEST_PASS!);
  await expect(page).toHaveURL(/inventory/);
});