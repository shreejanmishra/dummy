/**
 * Turns store values into human-readable summary rows for the review step.
 */
import { FIELD_TYPES } from '../config/constants.js';
import { getStepFields, isFormStep } from './stepper.js';
import { isEmpty } from './validation.js';

export const EMPTY_VALUE_LABEL = 'Not provided';

function getOptionLabel(field, value) {
  return field.options?.find((option) => option.value === value)?.label ?? String(value);
}

function formatDate(value) {
  // Parse as a calendar date (no timezone shift) and let the platform localise it.
  const [year, month, day] = String(value).split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date);
}

const FORMATTERS = {
  [FIELD_TYPES.SELECT]: getOptionLabel,
  [FIELD_TYPES.RADIO]: getOptionLabel,
  [FIELD_TYPES.CHECKBOX]: (_field, value) => (value ? 'Yes' : 'No'),
  [FIELD_TYPES.DATE]: (_field, value) => formatDate(value),
};

export function formatFieldValue(field, value) {
  if (field.type !== FIELD_TYPES.CHECKBOX && isEmpty(value)) return EMPTY_VALUE_LABEL;
  const format = FORMATTERS[field.type] ?? ((_field, raw) => String(raw).trim());
  return format(field, value);
}

/**
 * Build summary sections for every form step.
 * @returns {{ stepIndex:number, stepId:string, title:string, items:{name:string,label:string,value:string}[] }[]}
 */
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
