import { test, expect } from '../fixtures/api.fixture';
import { createValidBooking } from '../helpers/booking-data';

test('POST /booking - characterise incomplete booking data handling', async ({
  request,
}) => {
  const response = await request.post('/booking', {
    data: {
      firstname: 'Testimony',
      totalprice: 250,
      depositpaid: true,
    },
  });

  expect(response.status()).toBe(500);
});

test('POST /booking - characterise invalid date format handling', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: {
      firstname: 'Testimony',
      lastname: 'QA',
      totalprice: 250,
      depositpaid: true,
      bookingdates: {
        checkin: '10-01-2027',
        checkout: '15-01-2027',
      },
      additionalneeds: 'Breakfast',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(typeof body.bookingid).toBe('number');
  registerBookingForCleanup(body.bookingid);

  expect(body.booking.bookingdates.checkout).toBe('0NaN-aN-aN');
});

test('POST /booking - characterise invalid data type handling', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      totalprice: 'two hundred' as unknown as number,
      depositpaid: 'yes' as unknown as boolean,
    }),
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(typeof body.bookingid).toBe('number');
  registerBookingForCleanup(body.bookingid);

  expect(body.booking.totalprice).toBeNull();
  expect(body.booking.depositpaid).toBe(true);
});

test('POST /booking - characterise reversed booking date handling', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      bookingdates: {
        checkin: '2027-01-15',
        checkout: '2027-01-10',
      },
    }),
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(typeof body.bookingid).toBe('number');
  registerBookingForCleanup(body.bookingid);

  expect(body.booking.bookingdates.checkin).toBe('2027-01-15');
  expect(body.booking.bookingdates.checkout).toBe('2027-01-10');
});

test('POST /booking - characterise negative price handling', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      totalprice: -500,
    }),
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(typeof body.bookingid).toBe('number');
  registerBookingForCleanup(body.bookingid);

  expect(body.booking.totalprice).toBe(-500);
});

test('POST /booking - characterise empty guest name handling', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      firstname: '',
      lastname: '',
    }),
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(typeof body.bookingid).toBe('number');
  registerBookingForCleanup(body.bookingid);

  expect(body.booking.firstname).toBe('');
  expect(body.booking.lastname).toBe('');
});
