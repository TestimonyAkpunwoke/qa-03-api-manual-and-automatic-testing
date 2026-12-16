export interface BookingData {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

export type BookingOverrides = Partial<Omit<BookingData, 'bookingdates'>> & {
  bookingdates?: Partial<BookingData['bookingdates']>;
};

/**
 * Creates valid booking test data.
 * Individual fields can be overridden for specific scenarios.
 */
export function createValidBooking(
  overrides: BookingOverrides = {},
): BookingData {
  return {
    firstname: 'Testimony',
    lastname: 'QA Automation',
    totalprice: 250,
    depositpaid: true,
    additionalneeds: 'Breakfast',
    ...overrides,
    bookingdates: {
      checkin: '2027-01-10',
      checkout: '2027-01-15',
      ...overrides.bookingdates,
    },
  };
}
