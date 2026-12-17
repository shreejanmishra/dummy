/**
 * Sanity-checks the step configuration. Runs in development and in the test
 * suite so that a malformed new step fails fast with a clear message.
 */
import { FIELD_TYPES, STEP_TYPES } from '../config/constants.js';
import { validationRules } from './validation.js';

const OPTION_TYPES = new Set([FIELD_TYPES.SELECT, FIELD_TYPES.RADIO]);

function findDuplicates(list) {
  return list.filter((item, index) => list.indexOf(item) !== index);
}

/** @returns {string[]} list of problems (empty when the config is valid) */
export function getConfigProblems(steps) {
  const problems = [];
  const stepTypes = Object.values(STEP_TYPES);
  const fieldTypes = Object.values(FIELD_TYPES);

  if (!Array.isArray(steps) || steps.length === 0) return ['At least one step is required.'];

  findDuplicates(steps.map((step) => step.id)).forEach((id) => problems.push(`Duplicate step id "${id}".`));

  const fieldNames = steps.flatMap((step) => (step.fields ?? []).map((field) => field.name));
  findDuplicates(fieldNames).forEach((name) => problems.push(`Duplicate field name "${name}".`));

  steps.forEach((step, index) => {
    if (!step.id) problems.push(`Step at position ${index} is missing an id.`);
    if (!step.title) problems.push(`Step "${step.id}" is missing a title.`);
    if (!stepTypes.includes(step.type)) problems.push(`Step "${step.id}" has unknown type "${step.type}".`);
    if (step.type === STEP_TYPES.FORM && !step.fields?.length) {
      problems.push(`Form step "${step.id}" must define at least one field.`);
    }

    (step.fields ?? []).forEach((field) => {
      const where = `Field "${field.name}" in step "${step.id}"`;
      if (!field.name) problems.push(`A field in step "${step.id}" is missing a name.`);
      if (!field.label) problems.push(`${where} is missing a label.`);
      if (!fieldTypes.includes(field.type)) problems.push(`${where} has unknown type "${field.type}".`);
      if (OPTION_TYPES.has(field.type) && !field.options?.length) problems.push(`${where} needs options.`);
      (field.rules ?? []).forEach((rule) => {
        if (typeof rule.validate !== 'function' && !validationRules[rule.type]) {
          problems.push(`${where} uses unknown rule "${rule.type}".`);
        }
      });
    });
  });

  const reviewIndex = steps.findIndex((step) => step.type === STEP_TYPES.REVIEW);
  if (reviewIndex !== -1 && reviewIndex !== steps.length - 1) {
    problems.push('The review step must be the last step.');
  }

  return problems;
}

export function assertValidConfig(steps) {
  const problems = getConfigProblems(steps);
  if (problems.length) throw new Error(`Invalid step configuration:\n- ${problems.join('\n- ')}`);
  return steps;
}
