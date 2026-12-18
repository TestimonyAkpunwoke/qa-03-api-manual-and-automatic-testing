/**
 * Generates the Basic Authentication header
 * for the Restful Booker demo API.
 */
export function getBasicAuthHeader(): string {
  const credentials = Buffer.from('admin:password123').toString('base64');

  return `Basic ${credentials}`;
}

/**
 * Generates a Basic Authentication header
 * using deliberately invalid credentials.
 */
export function getInvalidBasicAuthHeader(): string {
  const credentials = Buffer.from('invalid-user:wrong-password').toString('base64');

  return `Basic ${credentials}`;
}
