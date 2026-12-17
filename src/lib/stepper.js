/**
 * Pure helpers that describe stepper behaviour (navigation rules, progress,
 * step status). Used by the store *and* by containers so the rules live in
 * exactly one place.
 */
import { FIELD_TYPES, STEP_STATUS, STEP_TYPES } from '../config/constants.js';
import { hasErrors, validateFields } from './validation.js';

export function getStepFields(step) {
  return step?.fields ?? [];
}

export function getAllFields(steps) {
  return steps.flatMap(getStepFields);
}

export function findField(steps, name) {
  return getAllFields(steps).find((field) => field.name === name);
}

export function isFormStep(step) {
  return step?.type === STEP_TYPES.FORM;
}

/** Default value for a field when the form starts (or is reset). */
export function getDefaultValue(field) {
  if (field.defaultValue !== undefined) return field.defaultValue;
  return field.type === FIELD_TYPES.CHECKBOX ? false : '';
}

export function getInitialValues(steps) {
  return Object.fromEntries(getAllFields(steps).map((field) => [field.name, getDefaultValue(field)]));
}

export function validateStep(step, values) {
  return validateFields(getStepFields(step), values);
}

export function isStepValid(step, values) {
  return !hasErrors(validateStep(step, values));
}

/** Index of the first step whose fields are invalid, or -1 if every step is valid. */
export function getFirstInvalidStepIndex(steps, values) {
  return steps.findIndex((step) => !isStepValid(step, values));
}

/**
 * The furthest step a user may jump to: they must have reached it before
 * AND every step before it must still be valid.
 */
export function getMaxReachableIndex(steps, values, furthestStepIndex) {
  const firstInvalid = getFirstInvalidStepIndex(steps, values);
  const validLimit = firstInvalid === -1 ? steps.length - 1 : firstInvalid;
  return Math.min(furthestStepIndex, validLimit);
}

export function canNavigateTo(targetIndex, { steps, values, furthestStepIndex }) {
  if (targetIndex < 0 || targetIndex >= steps.length) return false;
  return targetIndex <= getMaxReachableIndex(steps, values, furthestStepIndex);
}

export function getStepStatus(index, { steps, values, currentStepIndex, furthestStepIndex }) {
  if (index === currentStepIndex) return STEP_STATUS.CURRENT;
  if (!canNavigateTo(index, { steps, values, furthestStepIndex })) return STEP_STATUS.LOCKED;
  const step = steps[index];
  if (isFormStep(step) && index < furthestStepIndex && isStepValid(step, values)) {
    return STEP_STATUS.COMPLETE;
  }
  return STEP_STATUS.AVAILABLE;
}

/** Progress as a whole-number percentage (step 1 of 3 → 33). */
export function getProgressPercent(currentStepIndex, totalSteps) {
  if (totalSteps <= 0) return 0;
  return Math.round(((currentStepIndex + 1) / totalSteps) * 100);
}
