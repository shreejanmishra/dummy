// @vitest-environment node
/**
 * Guards for future steps: if someone adds a step or field type and forgets a
 * piece (registry entry, fixture, unique name…), these tests say exactly what.
 */
import { describe, expect, it } from 'vitest';
import { FIELD_TYPES, STEP_TYPES } from '../../src/config/constants.js';
import { STEPS } from '../../src/config/steps.js';
import { getConfigProblems } from '../../src/lib/configValidation.js';
import { getAllFields } from '../../src/lib/stepper.js';
import { validateField } from '../../src/lib/validation.js';
import { FIELD_REGISTRY } from '../../src/registry/fieldRegistry.js';
import { STEP_REGISTRY } from '../../src/registry/stepRegistry.js';
import { VALID_VALUES } from '../fixtures/validValues.js';

describe('step configuration', () => {
  it('is valid', () => {
    expect(getConfigProblems(STEPS)).toEqual([]);
  });

  it('has a renderer for every field type and a component for every step type', () => {
    Object.values(FIELD_TYPES).forEach((type) => expect(FIELD_REGISTRY[type], type).toBeDefined());
    Object.values(STEP_TYPES).forEach((type) => expect(STEP_REGISTRY[type], type).toBeDefined());
  });

  it.each(getAllFields(STEPS).map((field) => [field.name, field]))(
    'has a valid test fixture for "%s"',
    (name, field) => {
      expect(VALID_VALUES, `Add "${name}" to tests/fixtures/validValues.js`).toHaveProperty(name);
      expect(validateField(field, VALID_VALUES[name], VALID_VALUES)).toBeNull();
    },
  );

  it('reports common mistakes', () => {
    const problems = getConfigProblems([
      { id: 'r', title: 'Review', type: 'review' },
      { id: 'a', title: 'A', type: 'form', fields: [{ name: 'x', label: 'X', type: 'radio' }] },
      { id: 'a', type: 'mystery', fields: [{ name: 'x', label: 'Y', type: 'text', rules: [{ type: 'nope' }] }] },
    ]);
    expect(problems).toEqual(
      expect.arrayContaining([
        'Duplicate step id "a".',
        'Duplicate field name "x".',
        'Step "a" is missing a title.',
        'Step "a" has unknown type "mystery".',
        'Field "x" in step "a" needs options.',
        'Field "x" in step "a" uses unknown rule "nope".',
        'The review step must be the last step.',
      ]),
    );
  });
});
