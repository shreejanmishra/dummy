/**
 * Shared, framework-agnostic constants.
 * Keeping these in one place means config, logic, registries and tests
 * all agree on the same vocabulary.
 */

/** Every kind of step the stepper knows how to render. */
export const STEP_TYPES = Object.freeze({
  FORM: 'form',
  REVIEW: 'review',
});

/** Every kind of field the stepper knows how to render. */
export const FIELD_TYPES = Object.freeze({
  TEXT: 'text',
  EMAIL: 'email',
  TEL: 'tel',
  DATE: 'date',
  TEXTAREA: 'textarea',
  SELECT: 'select',
  RADIO: 'radio',
  CHECKBOX: 'checkbox',
});

/** Lifecycle of the overall form submission. */
export const SUBMIT_STATUS = Object.freeze({
  IDLE: 'idle',
  SUBMITTING: 'submitting',
  SUCCESS: 'success',
  ERROR: 'error',
});

/** Visual / semantic state of a single step in the progress indicator. */
export const STEP_STATUS = Object.freeze({
  CURRENT: 'current',
  COMPLETE: 'complete',
  AVAILABLE: 'available',
  LOCKED: 'locked',
});
