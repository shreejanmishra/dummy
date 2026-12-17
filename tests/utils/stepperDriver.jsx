/**
 * Generic, config-driven helpers for driving the stepper UI in tests.
 * They know how to fill ANY field type, so new steps need no new test code.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App.jsx';
import { FIELD_TYPES } from '../../src/config/constants.js';
import { LABELS } from '../../src/config/labels.js';
import { STEPS } from '../../src/config/steps.js';
import { getStepFields, isFormStep } from '../../src/lib/stepper.js';
import { VALID_VALUES } from '../fixtures/validValues.js';

export const FORM_STEPS = STEPS.filter(isFormStep);
export const REVIEW_INDEX = STEPS.length - 1;

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Matches a field's label even when followed by the visual "*" marker. */
export const labelMatcher = (field) => new RegExp(`^${escapeRegExp(field.label)}`);

export function renderApp() {
  const user = userEvent.setup({ delay: null });
  const utils = render(<App />);
  return { user, ...utils };
}

export function getControl(field) {
  if (field.type === FIELD_TYPES.RADIO) return screen.getByRole('group', { name: labelMatcher(field) });
  if (field.type === FIELD_TYPES.CHECKBOX) return screen.getByRole('checkbox', { name: labelMatcher(field) });
  return screen.getByLabelText(labelMatcher(field));
}

export async function fillField(user, field, value) {
  switch (field.type) {
    case FIELD_TYPES.SELECT:
      await user.selectOptions(getControl(field), value);
      break;
    case FIELD_TYPES.RADIO: {
      const option = field.options.find((item) => item.value === value);
      await user.click(screen.getByRole('radio', { name: option.label }));
      break;
    }
    case FIELD_TYPES.CHECKBOX: {
      const checkbox = getControl(field);
      if (checkbox.checked !== value) await user.click(checkbox);
      break;
    }
    case FIELD_TYPES.DATE:
      // Typing into date inputs is not supported by jsdom; set the value directly.
      fireEvent.change(getControl(field), { target: { value } });
      break;
    default: {
      const input = getControl(field);
      await user.clear(input);
      await user.type(input, value);
    }
  }
}

export async function fillStep(user, step, values = VALID_VALUES) {
  for (const field of getStepFields(step)) {
    await fillField(user, field, values[field.name]);
  }
}

export const getNextButton = () => screen.getByRole('button', { name: LABELS.next });
export const getPreviousButton = () => screen.getByRole('button', { name: LABELS.previous });
export const getSubmitButton = () => screen.getByRole('button', { name: LABELS.submit });

/** Fill every step before `targetIndex` with valid data and advance to it. */
export async function advanceTo(user, targetIndex) {
  for (let index = 0; index < targetIndex; index += 1) {
    await fillStep(user, STEPS[index]);
    await user.click(getNextButton());
  }
}

export function getStepHeading() {
  return screen.getByRole('heading', { level: 2 });
}
