import { test, expect } from '@playwright/test';

test('GET /ping - API health check', async ({ request }) => {
  const response = await request.get('/ping');

  expect(response.status()).toBe(201);

  const responseBody = await response.text();

  expect(responseBody).toBe('Created');
});
