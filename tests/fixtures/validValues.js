/**
 * Valid sample answers keyed by field name — used by the config-driven tests.
 *
 * When you add a field to src/config/steps.js, add a valid value here too.
 * tests/unit/config.test.js fails with a clear message if you forget.
 */
export const VALID_VALUES = {
  fullName: 'Ada Lovelace',
  email: 'ada@example.com',
  phone: '+44 20 7946 0958',
  dateOfBirth: '1990-12-10',
  country: 'gb',
  plan: 'pro',
  bio: 'Mathematician and writer.',
  acceptTerms: true,
};
