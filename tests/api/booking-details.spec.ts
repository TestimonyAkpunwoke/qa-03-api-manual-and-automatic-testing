import { test, expect } from '@playwright/test';

test('GET /booking/:id - retrieve an existing booking', async ({ request }) => {
  const listResponse = await request.get('/booking');

  expect(listResponse.status()).toBe(200);

  const bookings = await listResponse.json();

  expect(Array.isArray(bookings)).toBe(true);
  expect(bookings.length).toBeGreaterThan(0);

  const bookingId = bookings[0].bookingid;

  expect(typeof bookingId).toBe('number');

  const response = await request.get(`/booking/${bookingId}`);

  expect(response.status()).toBe(200);

  const booking = await response.json();

  expect(typeof booking.firstname).toBe('string');
  expect(typeof booking.lastname).toBe('string');
  expect(typeof booking.totalprice).toBe('number');
  expect(typeof booking.depositpaid).toBe('boolean');

  expect(typeof booking.bookingdates).toBe('object');
  expect(booking.bookingdates).not.toBeNull();

  expect(typeof booking.bookingdates.checkin).toBe('string');
  expect(typeof booking.bookingdates.checkout).toBe('string');

  if (booking.additionalneeds !== undefined) {
    expect(typeof booking.additionalneeds).toBe('string');
  }
});
