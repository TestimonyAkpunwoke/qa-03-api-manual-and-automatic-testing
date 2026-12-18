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

  const retrievedBooking = await getResponse.json();

  expect(retrievedBooking.firstname).toBe(bookingData.firstname);
  expect(retrievedBooking.lastname).toBe(bookingData.lastname);
  expect(retrievedBooking.totalprice).toBe(bookingData.totalprice);
  expect(retrievedBooking.depositpaid).toBe(bookingData.depositpaid);
  expect(retrievedBooking.bookingdates).toEqual(bookingData.bookingdates);
  expect(retrievedBooking.additionalneeds).toBe(bookingData.additionalneeds);

  // UPDATE - PUT
  const updatedBookingData = {
    ...bookingData,
    firstname: 'Updated',
    lastname: 'PUT Test',
  };

  const putResponse = await request.put(`/booking/${bookingId}`, {
    headers: { Authorization: authHeader },
    data: updatedBookingData,
  });

  expect(putResponse.status()).toBe(200);

  // VERIFY PUT
  const afterPut = await request.get(`/booking/${bookingId}`);

  expect(afterPut.status()).toBe(200);

  const putBooking = await afterPut.json();

  expect(putBooking.firstname).toBe(updatedBookingData.firstname);
  expect(putBooking.lastname).toBe(updatedBookingData.lastname);
  expect(putBooking.totalprice).toBe(updatedBookingData.totalprice);
  expect(putBooking.depositpaid).toBe(updatedBookingData.depositpaid);
  expect(putBooking.bookingdates).toEqual(updatedBookingData.bookingdates);
  expect(putBooking.additionalneeds).toBe(updatedBookingData.additionalneeds);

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
  expect(patchBooking.lastname).toBe('PUT Test');
  expect(patchBooking.totalprice).toBe(updatedBookingData.totalprice);
  expect(patchBooking.depositpaid).toBe(updatedBookingData.depositpaid);
  expect(patchBooking.bookingdates).toEqual(updatedBookingData.bookingdates);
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
