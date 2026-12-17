/**
 * Deterministic DOM ids for fields, so labels, hints, errors and the error
 * summary can all reference each other without any component needing state.
 */
import { FIELD_TYPES } from '../config/constants.js';

export function getFieldIds(field) {
  const base = `field-${field.name}`;
  const firstOptionId = field.options?.length ? `${base}-${field.options[0].value}` : base;
  return {
    inputId: base,
    hintId: `${base}-hint`,
    errorId: `${base}-error`,
    // Radio groups have no single input; focus/link to the first option instead.
    focusId: field.type === FIELD_TYPES.RADIO ? firstOptionId : base,
  };
}

export function getOptionId(field, optionValue) {
  return `field-${field.name}-${optionValue}`;
}

/** Join the ids that should describe an input, skipping ones that are not rendered. */
export function getDescribedBy({ hintId, errorId }, { hasHint, hasError }) {
  return [hasHint && hintId, hasError && errorId].filter(Boolean).join(' ') || undefined;
}
