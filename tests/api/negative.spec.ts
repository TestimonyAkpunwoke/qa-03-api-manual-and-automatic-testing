
import { test, expect } from '../fixtures/api.fixture';
import { createValidBooking } from '../helpers/booking-data';
import { getInvalidBasicAuthHeader } from '../helpers/auth';

test('GET /booking/:id - reject nonexistent booking', async ({ request }) => {
  const response = await request.get('/booking/999999999');

  expect(response.status()).toBe(404);
});

test('PUT /booking/:id - reject missing authentication', async ({
  request,
  registerBookingForCleanup,
}) => {
  const bookingData = createValidBooking();

  const createResponse = await request.post('/booking', {
    data: bookingData,
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');
  registerBookingForCleanup(bookingId);

  const response = await request.put(`/booking/${bookingId}`, {
    data: bookingData,
  });

  expect(response.status()).toBe(403);
});

test('PATCH /booking/:id - reject missing authentication', async ({
  request,
  registerBookingForCleanup,
}) => {
  const createResponse = await request.post('/booking', {
    data: createValidBooking(),
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');
  registerBookingForCleanup(bookingId);

  const response = await request.patch(`/booking/${bookingId}`, {
    data: {
      additionalneeds: 'Unauthorised update',
    },
  });

  expect(response.status()).toBe(403);
});

test('DELETE /booking/:id - reject missing authentication', async ({
  request,
  registerBookingForCleanup,
}) => {
  const createResponse = await request.post('/booking', {
    data: createValidBooking(),
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');
  registerBookingForCleanup(bookingId);

  const response = await request.delete(`/booking/${bookingId}`);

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

test('PUT /booking/:id - reject invalid authentication', async ({
  request,
  registerBookingForCleanup,
}) => {
  const createResponse = await request.post('/booking', {
    data: createValidBooking(),
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');
  registerBookingForCleanup(bookingId);

  const beforeResponse = await request.get(`/booking/${bookingId}`);

  expect(beforeResponse.status()).toBe(200);

  const bookingBefore = await beforeResponse.json();

  const response = await request.put(`/booking/${bookingId}`, {
    headers: {
      Authorization: getInvalidBasicAuthHeader(),
    },
    data: createValidBooking(),
  });

  expect(response.status()).toBe(403);

  const afterResponse = await request.get(`/booking/${bookingId}`);

  expect(afterResponse.status()).toBe(200);

  const bookingAfter = await afterResponse.json();

  expect(bookingAfter).toEqual(bookingBefore);
});

test('PATCH /booking/:id - reject invalid authentication', async ({
  request,
  registerBookingForCleanup,
}) => {
  const createResponse = await request.post('/booking', {
    data: createValidBooking(),
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');
  registerBookingForCleanup(bookingId);

  const beforeResponse = await request.get(`/booking/${bookingId}`);

  expect(beforeResponse.status()).toBe(200);

  const bookingBefore = await beforeResponse.json();

  const response = await request.patch(`/booking/${bookingId}`, {
    headers: {
      Authorization: getInvalidBasicAuthHeader(),
    },
    data: {
      additionalneeds: 'Unauthorised update',
    },
  });

  expect(response.status()).toBe(403);

  const afterResponse = await request.get(`/booking/${bookingId}`);

  expect(afterResponse.status()).toBe(200);

  const bookingAfter = await afterResponse.json();

  expect(bookingAfter).toEqual(bookingBefore);
});

test('DELETE /booking/:id - reject invalid authentication', async ({
  request,
  registerBookingForCleanup,
}) => {
  const createResponse = await request.post('/booking', {
    data: createValidBooking(),
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');
  registerBookingForCleanup(bookingId);

  const beforeResponse = await request.get(`/booking/${bookingId}`);

  expect(beforeResponse.status()).toBe(200);

  const bookingBefore = await beforeResponse.json();

  const response = await request.delete(`/booking/${bookingId}`, {
    headers: {
      Authorization: getInvalidBasicAuthHeader(),
    },
  });

  expect(response.status()).toBe(403);

  const afterResponse = await request.get(`/booking/${bookingId}`);

  expect(afterResponse.status()).toBe(200);

  const bookingAfter = await afterResponse.json();

  expect(bookingAfter).toEqual(bookingBefore);
});
