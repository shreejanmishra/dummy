/**
 * Pure, framework-agnostic stepper, summary, ID, and focus helpers.
 * Keeping shared domain logic here avoids duplicating rules across the store and containers.
 */
import { hasErrors, isEmpty, validateFields } from './validation.js';

export const EMPTY_VALUE_LABEL = 'Not provided';

export function getStepFields(step) {
  return step?.fields ?? [];
}

export function getAllFields(steps) {
  return steps.flatMap(getStepFields);
}

export function isFormStep(step) {
  return step?.type === 'form';
}

export function getInitialValues(steps) {
  return Object.fromEntries(
    getAllFields(steps).map((field) => [
      field.name,
      field.defaultValue !== undefined ? field.defaultValue : field.type === 'checkbox' ? false : '',
    ]),
  );
}

export function validateStep(step, values) {
  return validateFields(getStepFields(step), values);
}

export function getFirstInvalidStepIndex(steps, values) {
  return steps.findIndex((step) => hasErrors(validateStep(step, values)));
}

export function canNavigateTo(targetIndex, { steps, values, furthestStepIndex }) {
  if (targetIndex < 0 || targetIndex >= steps.length) return false;
  const firstInvalid = getFirstInvalidStepIndex(steps, values);
  const validLimit = firstInvalid === -1 ? steps.length - 1 : firstInvalid;
  return targetIndex <= Math.min(furthestStepIndex, validLimit);
}

export function getStepStatus(index, { steps, values, currentStepIndex, furthestStepIndex }) {
  if (index === currentStepIndex) return 'current';
  if (!canNavigateTo(index, { steps, values, furthestStepIndex })) return 'locked';
  const step = steps[index];
  if (isFormStep(step) && index < furthestStepIndex && !hasErrors(validateStep(step, values))) {
    return 'complete';
  }
  return 'available';
}

export function getProgressPercent(currentStepIndex, totalSteps) {
  if (totalSteps <= 0) return 0;
  return Math.round(((currentStepIndex + 1) / totalSteps) * 100);
}

function formatDate(value) {
  const [year, month, day] = String(value).split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date);
}

export function formatFieldValue(field, value) {
  if (field.type === 'checkbox') return value ? 'Yes' : 'No';
  if (isEmpty(value)) return EMPTY_VALUE_LABEL;
  if (field.type === 'select' || field.type === 'radio') {
    return field.options?.find((opt) => opt.value === value)?.label ?? String(value);
  }
  if (field.type === 'date') return formatDate(value);
  return String(value).trim();
}

export function buildSummary(steps, values) {
  return steps
    .map((step, stepIndex) => ({ step, stepIndex }))
    .filter(({ step }) => isFormStep(step))
    .map(({ step, stepIndex }) => ({
      stepIndex,
      stepId: step.id,
      title: step.title,
      items: getStepFields(step).map((field) => ({
        name: field.name,
        label: field.label,
        value: formatFieldValue(field, values[field.name]),
      })),
    }));
}

export function getFieldIds(field) {
  const base = `field-${field.name}`;
  const firstOptionId = field.options?.length ? `${base}-${field.options[0].value}` : base;
  return {
    inputId: base,
    hintId: `${base}-hint`,
    errorId: `${base}-error`,
    focusId: field.type === 'radio' ? firstOptionId : base,
  };
}

export function focusElementById(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  element.focus({ preventScroll: true });
  element.scrollIntoView?.({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}
