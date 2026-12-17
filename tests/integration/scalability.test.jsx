/**
 * Proves future scalability: adding a new step to the configuration scales
 * progress, navigation, validation, data preservation, review summary, and
 * submission automatically without modifying any component, hook, or store file.
 */
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FIELD_TYPES, STEP_TYPES } from '../../src/config/constants.js';
import { LABELS } from '../../src/config/labels.js';
import { STEPS } from '../../src/config/steps.js';
import { assertValidConfig } from '../../src/lib/configValidation.js';
import { useFormStore } from '../../src/store/useFormStore.js';
import { VALID_VALUES } from '../fixtures/validValues.js';
import {
  fillStep,
  getNextButton,
  getPreviousButton,
  getStepHeading,
  getSubmitButton,
  renderApp,
} from '../utils/stepperDriver.jsx';

const EXTRA_STEP = {
  id: 'organization',
  title: 'Organization details',
  description: 'Optional workplace details for team onboarding.',
  type: STEP_TYPES.FORM,
  fields: [
    {
      name: 'companyName',
      label: 'Company name',
      type: FIELD_TYPES.TEXT,
      required: true,
      rules: [{ type: 'minLength', value: 2 }],
    },
    {
      name: 'role',
      label: 'Primary role',
      type: FIELD_TYPES.SELECT,
      required: true,
      placeholder: 'Select a role',
      options: [
        { value: 'eng', label: 'Engineering' },
        { value: 'design', label: 'Design' },
      ],
    },
  ],
};

const EXTENDED_STEPS = [...STEPS.slice(0, -1), EXTRA_STEP, STEPS.at(-1)];
const EXTENDED_VALUES = {
  ...VALID_VALUES,
  companyName: 'Analytical Engine Ltd',
  role: 'eng',
};

describe('future scalability (4-step configuration)', () => {
  it('seamlessly runs a 4-step flow from start to confirmation via config alone', async () => {
    assertValidConfig(EXTENDED_STEPS);
    useFormStore.setState({ steps: EXTENDED_STEPS });
    useFormStore.getState().reset();

    const { user } = renderApp();

    // Step 1 of 4 (25%)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '25');
    await fillStep(user, EXTENDED_STEPS[0], EXTENDED_VALUES);
    await user.click(getNextButton());

    // Step 2 of 4 (50%)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
    await fillStep(user, EXTENDED_STEPS[1], EXTENDED_VALUES);
    await user.click(getNextButton());

    // Newly added Step 3 of 4 (75%) — validates mandatory fields, then preserves answers
    expect(getStepHeading()).toHaveTextContent('Organization details');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75');
    await user.click(getNextButton());
    expect(screen.getByRole('heading', { name: LABELS.errorSummaryTitle })).toBeInTheDocument();

    await fillStep(user, EXTRA_STEP, EXTENDED_VALUES);
    await user.click(getPreviousButton());
    await user.click(getNextButton());
    expect(useFormStore.getState().values.companyName).toBe('Analytical Engine Ltd');
    await user.click(getNextButton());

    // Step 4 of 4 (100%) — Review automatically includes the new step's summary + Change action
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
    const orgSection = screen.getByRole('region', { name: 'Organization details' });
    expect(within(orgSection).getByText('Analytical Engine Ltd')).toBeInTheDocument();
    expect(within(orgSection).getByText('Engineering')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: `${LABELS.change} Organization details` })).toBeInTheDocument();

    await user.click(getSubmitButton());
    expect(await screen.findByRole('heading', { name: LABELS.successTitle })).toHaveFocus();
  });
});
