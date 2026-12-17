import { test as base } from '@playwright/test';
import { getBasicAuthHeader } from '../helpers/auth';

type ApiFixtures = {
  registerBookingForCleanup: (bookingId: number) => void;
};

/**
 * Extends Playwright's test with automatic cleanup
 * for bookings registered during a test.
 */
export const test = base.extend<ApiFixtures>({
  registerBookingForCleanup: async ({ request }, use) => {
    const bookingIds = new Set<number>();

    await use((bookingId: number) => {
      bookingIds.add(bookingId);
    });

    const authHeader = getBasicAuthHeader();
    const cleanupErrors: string[] = [];

    for (const bookingId of bookingIds) {
      try {
        // Check whether the booking still exists.
        const getResponse = await request.get(`/booking/${bookingId}`);

        if (getResponse.status() === 404) {
          continue;
        }

        if (getResponse.status() !== 200) {
          throw new Error(
            `GET returned HTTP ${getResponse.status()}.`,
          );
        }

        // Delete only if the booking still exists.
        const deleteResponse = await request.delete(`/booking/${bookingId}`, {
          headers: {
            Authorization: authHeader,
          },
        });

        if (![201, 404].includes(deleteResponse.status())) {
          throw new Error(
            `DELETE returned HTTP ${deleteResponse.status()}.`,
          );
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);

        cleanupErrors.push(
          `Booking ${bookingId}: ${message}`,
        );
      }
    }

    if (cleanupErrors.length > 0) {
      throw new Error(
        `Booking cleanup failed:\n${cleanupErrors.join('\n')}`,
      );
    }
  },
});

export { expect } from '@playwright/test';
