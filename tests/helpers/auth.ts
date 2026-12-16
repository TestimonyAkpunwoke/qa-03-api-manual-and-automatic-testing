
/**
 * Generates the Basic Authentication header
 * for the Restful Booker demo API.
 */
export function getBasicAuthHeader(): string {
  const credentials = Buffer.from('admin:password123').toString('base64');

  return `Basic ${credentials}`;
}
