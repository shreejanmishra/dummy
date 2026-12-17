// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { isEmpty, validateField, validateFields } from '../../src/lib/validation.js';

const field = (overrides) => ({ name: 'x', label: 'Name', type: 'text', ...overrides });

describe('isEmpty', () => {
  it.each([undefined, null, '', '   ', false, []])('treats %j as empty', (value) => {
    expect(isEmpty(value)).toBe(true);
  });
  it.each(['a', 0, true, ['a']])('treats %j as filled', (value) => {
    expect(isEmpty(value)).toBe(false);
  });
});

describe('validateField', () => {
  it('requires mandatory fields with a default or custom message', () => {
    expect(validateField(field({ required: true }), '')).toBe('Name is required.');
    expect(validateField(field({ required: true, requiredMessage: 'Custom' }), '')).toBe('Custom');
  });

  it('skips rules for empty optional fields', () => {
    expect(validateField(field({ rules: [{ type: 'email' }] }), '')).toBeNull();
  });

  it.each([
    ['minLength', { type: 'minLength', value: 3 }, 'ab', 'abc'],
    ['maxLength', { type: 'maxLength', value: 3 }, 'abcd', 'abc'],
    ['pattern', { type: 'pattern', value: '^\\d+$' }, '12a', '123'],
    ['email', { type: 'email' }, 'nope@', 'a@b.co'],
    ['phone', { type: 'phone' }, 'call me', '+1 (555) 010-9999'],
    ['pastDate', { type: 'pastDate' }, '2999-01-01', '2000-01-01'],
  ])('%s rule rejects invalid and accepts valid values', (_name, rule, invalid, valid) => {
    const f = field({ rules: [rule] });
    expect(validateField(f, invalid)).toEqual(expect.any(String));
    expect(validateField(f, valid)).toBeNull();
  });

  it('supports custom validate functions with access to all values', () => {
    const f = field({ rules: [{ validate: (value, _rule, _f, all) => (value === all.other ? null : 'Must match') }] });
    expect(validateField(f, 'a', { other: 'b' })).toBe('Must match');
    expect(validateField(f, 'a', { other: 'a' })).toBeNull();
  });

  it('allows a rule-level message override', () => {
    expect(validateField(field({ rules: [{ type: 'minLength', value: 5, message: 'Too short!' }] }), 'ab')).toBe(
      'Too short!',
    );
  });

  it('throws for unknown rules', () => {
    expect(() => validateField(field({ rules: [{ type: 'nope' }] }), 'a')).toThrow(/Unknown validation rule/);
  });
});

describe('validateFields', () => {
  it('returns only the invalid fields', () => {
    const fields = [field({ name: 'a', required: true }), field({ name: 'b', required: true })];
    expect(validateFields(fields, { a: 'ok', b: '' })).toEqual({ b: 'Name is required.' });
  });
});
