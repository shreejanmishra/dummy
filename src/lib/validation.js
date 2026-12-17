/**
 * Pure, framework-agnostic validation helpers.
 * Nothing in here knows about React or Zustand, which keeps it trivially testable.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s\-().]{7,20}$/;

/** True when a value should be treated as "not provided". */
export function isEmpty(value) {
  if (value === undefined || value === null || value === false) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/**
 * Built-in rule implementations.
 * Signature: (value, rule, field, allValues) => errorMessage | null
 * Add a new rule here and it becomes available to every field in the config.
 */
export const validationRules = {
  minLength: (value, rule, field) =>
    String(value).trim().length >= rule.value
      ? null
      : `${field.label} must be at least ${rule.value} characters.`,

  maxLength: (value, rule, field) =>
    String(value).trim().length <= rule.value
      ? null
      : `${field.label} must be ${rule.value} characters or fewer.`,

  pattern: (value, rule, field) =>
    new RegExp(rule.value).test(String(value)) ? null : `${field.label} is not in the correct format.`,

  email: (value) =>
    EMAIL_PATTERN.test(String(value).trim()) ? null : 'Enter a valid email address, like name@example.com.',

  phone: (value) =>
    PHONE_PATTERN.test(String(value).trim())
      ? null
      : 'Enter a valid phone number using digits, spaces, +, - or brackets.',

  pastDate: (value, rule, field) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return `Enter a valid ${field.label.toLowerCase()}.`;
    return date < new Date() ? null : `${field.label} must be in the past.`;
  },
};

/** Validate a single field. Returns an error message or null. */
export function validateField(field, value, allValues = {}) {
  if (isEmpty(value)) {
    return field.required ? (field.requiredMessage ?? `${field.label} is required.`) : null;
  }

  for (const rule of field.rules ?? []) {
    const check = typeof rule.validate === 'function' ? rule.validate : validationRules[rule.type];
    if (!check) throw new Error(`Unknown validation rule "${rule.type}" on field "${field.name}".`);
    const message = check(value, rule, field, allValues);
    if (message) return rule.message ?? message;
  }

  return null;
}

/** Validate a list of fields. Returns `{ [fieldName]: message }` for invalid fields only. */
export function validateFields(fields, values) {
  return fields.reduce((errors, field) => {
    const message = validateField(field, values[field.name], values);
    if (message) errors[field.name] = message;
    return errors;
  }, {});
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
