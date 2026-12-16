import { test, expect } from '../fixtures/api.fixture';
import { createValidBooking } from '../helpers/booking-data';
import { getBasicAuthHeader } from '../helpers/auth';

test('Booking CRUD lifecycle - create, read, update and delete', async ({
  request,
  registerBookingForCleanup,
}) => {
  const authHeader = getBasicAuthHeader();
  const bookingData = createValidBooking();

  // CREATE
  const createResponse = await request.post('/booking', {
    data: bookingData,
  });

  expect(createResponse.status()).toBe(200);

  const created = await createResponse.json();
  const bookingId = created.bookingid;

  expect(typeof bookingId).toBe('number');

  // Register immediately so fixture cleanup can handle failures.
  registerBookingForCleanup(bookingId);

  // READ
  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);

  // UPDATE - PUT
  const putResponse = await request.put(`/booking/${bookingId}`, {
    headers: { Authorization: authHeader },
    data: {
      ...bookingData,
      firstname: 'Updated',
      lastname: 'PUT Test',
    },
  });

  expect(putResponse.status()).toBe(200);

  // VERIFY PUT
  const afterPut = await request.get(`/booking/${bookingId}`);
  expect(afterPut.status()).toBe(200);

  const putBooking = await afterPut.json();

  expect(putBooking.firstname).toBe('Updated');
  expect(putBooking.lastname).toBe('PUT Test');

  // PARTIAL UPDATE - PATCH
  const patchResponse = await request.patch(`/booking/${bookingId}`, {
    headers: { Authorization: authHeader },
    data: {
      additionalneeds: 'Dinner',
    },
  });

  expect(patchResponse.status()).toBe(200);

  // VERIFY PATCH
  const afterPatch = await request.get(`/booking/${bookingId}`);
  expect(afterPatch.status()).toBe(200);

  const patchBooking = await afterPatch.json();

  expect(patchBooking.firstname).toBe('Updated');
  expect(patchBooking.additionalneeds).toBe('Dinner');

  // DELETE
  const deleteResponse = await request.delete(`/booking/${bookingId}`, {
    headers: { Authorization: authHeader },
  });

  expect(deleteResponse.status()).toBe(201);

  // VERIFY DELETION
  const afterDelete = await request.get(`/booking/${bookingId}`);

  expect(afterDelete.status()).toBe(404);
});
