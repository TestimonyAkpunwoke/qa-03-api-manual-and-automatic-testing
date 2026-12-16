import { test, expect } from '@playwright/test';

test('GET /booking - retrieve booking IDs', async ({ request }) => {
  const response = await request.get('/booking');

  expect(response.status()).toBe(200);

  const bookings = await response.json();

  expect(Array.isArray(bookings)).toBe(true);
  expect(bookings.length).toBeGreaterThan(0);

  for (const booking of bookings) {
    expect(booking).toHaveProperty('bookingid');
    expect(typeof booking.bookingid).toBe('number');
  }
});
