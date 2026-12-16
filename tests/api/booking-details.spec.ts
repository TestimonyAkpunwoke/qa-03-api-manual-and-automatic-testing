import { test, expect } from '@playwright/test';

test('GET /booking/:id - retrieve an existing booking', async ({ request }) => {
  const listResponse = await request.get('/booking');
  expect(listResponse.status()).toBe(200);

  const bookings = await listResponse.json();
  expect(bookings.length).toBeGreaterThan(0);

  const bookingId = bookings[0].bookingid;

  const response = await request.get(`/booking/${bookingId}`);

  expect(response.status()).toBe(200);

  const booking = await response.json();

  expect(booking).toHaveProperty('firstname');
  expect(booking).toHaveProperty('lastname');
  expect(booking).toHaveProperty('totalprice');
  expect(booking).toHaveProperty('depositpaid');
  expect(booking).toHaveProperty('bookingdates');
  expect(booking.bookingdates).toHaveProperty('checkin');
  expect(booking.bookingdates).toHaveProperty('checkout');
});
