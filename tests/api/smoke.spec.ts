import { test, expect } from '@playwright/test';

test('GET /users/1 returns a user', async ({ request }) => {
  const res = await request.get('/users/1');
  expect(res.status()).toBe(200);
  expect(await res.json()).toHaveProperty('name');
});