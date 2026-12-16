import { test, expect } from '@playwright/test';

test('GET /booking/:id - reject nonexistent booking', async ({ request }) => {
  const response = await request.get('/booking/999999999');

  expect(response.status()).toBe(404);
});

test('PUT /booking/:id - reject missing authentication', async ({ request }) => {
  const response = await request.put('/booking/999999999', {
    data: {
      firstname: 'Test',
      lastname: 'User',
      totalprice: 100,
      depositpaid: true,
      bookingdates: {
        checkin: '2027-01-10',
        checkout: '2027-01-15',
      },
      additionalneeds: 'Breakfast',
    },
  });

  expect(response.status()).toBe(403);
});

test('POST /auth - reject invalid credentials', async ({ request }) => {
  const response = await request.post('/auth', {
    data: {
      username: 'invalid-user',
      password: 'wrong-password',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveProperty('reason');
  expect(body.reason).toBe('Bad credentials');
});
