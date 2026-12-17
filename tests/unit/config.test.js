// @vitest-environment node
/**
 * Guards for future steps: verifies that every configured step, field type,
 * validation rule, and test fixture is wired properly.
 */
import { describe, expect, it } from 'vitest';
import { FIELD_COMPONENTS } from '../../src/components/containers/FieldContainer.jsx';
import { STEP_COMPONENTS } from '../../src/components/containers/FormStepperContainer.jsx';
import { STEPS } from '../../src/config/steps.js';
import { getAllFields, getStepFields } from '../../src/lib/stepper.js';
import { validateField, validationRules } from '../../src/lib/validation.js';
import { VALID_VALUES } from '../fixtures/validValues.js';

describe('step configuration', () => {
  it('has unique step ids and registered step components', () => {
    const ids = STEPS.map((step) => step.id);
    expect(new Set(ids).size).toBe(ids.length);

    STEPS.forEach((step) => {
      expect(step.title).toBeTruthy();
      expect(STEP_COMPONENTS[step.type], `Unknown step type "${step.type}"`).toBeDefined();
      if (step.type === 'form') {
        expect(getStepFields(step).length).toBeGreaterThan(0);
      }
    });
  });

  it('has unique field names, registered field controls, and valid rules', () => {
    const fields = getAllFields(STEPS);
    const names = fields.map((field) => field.name);
    expect(new Set(names).size).toBe(names.length);

    fields.forEach((field) => {
      expect(field.label).toBeTruthy();
      expect(FIELD_COMPONENTS[field.type], `Unknown field type "${field.type}"`).toBeDefined();
      if (field.type === 'select' || field.type === 'radio') {
        expect(field.options?.length).toBeGreaterThan(0);
      }
      (field.rules ?? []).forEach((rule) => {
        const isKnown = typeof rule.validate === 'function' || Boolean(validationRules[rule.type]);
        expect(isKnown, `Unknown rule "${rule.type}" on "${field.name}"`).toBe(true);
      });
    });
  });

  it.each(getAllFields(STEPS).map((field) => [field.name, field]))(
    'has a valid test fixture for "%s"',
    (name, field) => {
      expect(VALID_VALUES, `Add "${name}" to tests/fixtures/validValues.js`).toHaveProperty(name);
      expect(validateField(field, VALID_VALUES[name], VALID_VALUES)).toBeNull();
    },
  );
});
