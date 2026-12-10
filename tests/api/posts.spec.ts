import { test, expect } from '@playwright/test';

test('GET /posts returns a list', async ({ request }) => {
  const res = await request.get('/posts');
  expect(res.ok()).toBeTruthy();
  const posts = await res.json();
  expect(posts.length).toBeGreaterThan(0);
});

test('POST /posts creates a post', async ({ request }) => {
  const res = await request.post('/posts', {
    data: { title: 'hello', body: 'world', userId: 1 },
  });
  expect(res.status()).toBe(201);
  expect(await res.json()).toMatchObject({ title: 'hello' });
});