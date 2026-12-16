import { test, expect } from '../fixtures/api.fixture';
import { createValidBooking } from '../helpers/booking-data';

test('POST /booking - investigate invalid data types', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      totalprice: 'two hundred' as unknown as number,
      depositpaid: 'yes' as unknown as boolean,
    }),
  });

  const body = await response.json();

  if (typeof body.bookingid === 'number') {
    registerBookingForCleanup(body.bookingid);
  }

  console.log('Invalid types response:', response.status(), body);

  // Characterisation: observe API behaviour without approving it.
  expect([200, 400, 500]).toContain(response.status());
});

test('POST /booking - investigate reversed booking dates', async ({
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

  const body = await response.json();

  if (typeof body.bookingid === 'number') {
    registerBookingForCleanup(body.bookingid);
  }

  console.log('Reversed dates response:', response.status(), body);

  expect([200, 400, 500]).toContain(response.status());
});

test('POST /booking - investigate negative booking price', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      totalprice: -500,
    }),
  });

  const body = await response.json();

  if (typeof body.bookingid === 'number') {
    registerBookingForCleanup(body.bookingid);
  }

  console.log('Negative price response:', response.status(), body);

  expect([200, 400, 500]).toContain(response.status());
});

test('POST /booking - investigate empty guest names', async ({
  request,
  registerBookingForCleanup,
}) => {
  const response = await request.post('/booking', {
    data: createValidBooking({
      firstname: '',
      lastname: '',
    }),
  });

  const body = await response.json();

  if (typeof body.bookingid === 'number') {
    registerBookingForCleanup(body.bookingid);
  }

  console.log('Empty names response:', response.status(), body);

  expect([200, 400, 500]).toContain(response.status());
});
