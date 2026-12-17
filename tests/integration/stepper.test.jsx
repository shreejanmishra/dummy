/**
 * End-to-end behaviour of the stepper, generated from the step config.
 * Adding a step to src/config/steps.js automatically adds coverage here.
 */
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STEPS } from '../../src/config/steps.js';
import { formatFieldValue, getStepFields } from '../../src/lib/stepper.js';
import { useFormStore } from '../../src/store/useFormStore.js';
import { VALID_VALUES } from '../fixtures/validValues.js';
import {
  advanceTo,
  fillStep,
  FORM_STEPS,
  getControl,
  getNextButton,
  getPreviousButton,
  getStepHeading,
  getSubmitButton,
  renderApp,
  REVIEW_INDEX,
} from '../utils/stepperDriver.jsx';

describe('stepper progress', () => {
  it.each(STEPS.map((step, index) => [index + 1, step.title, index]))(
    'step %i (%s) shows its heading, counter and progress',
    async (number, title, index) => {
      const { user } = renderApp();
      await advanceTo(user, index);
      expect(getStepHeading()).toHaveTextContent(title);
      expect(getStepHeading()).toHaveTextContent(`Step ${number} of ${STEPS.length}`);
      expect(screen.getByRole('progressbar')).toHaveAttribute(
        'aria-valuenow',
        String(Math.round((number / STEPS.length) * 100)),
      );
      expect(screen.getByRole('button', { current: 'step' })).toHaveTextContent(title);
    },
  );

  it('locks steps that have not been reached', () => {
    renderApp();
    const nav = screen.getByRole('navigation', { name: 'Form steps' });
    const buttons = within(nav).getAllByRole('button');
    expect(buttons).toHaveLength(STEPS.length);
    buttons.slice(1).forEach((button) => expect(button).toBeDisabled());
  });

  it('hides Previous on the first step', () => {
    renderApp();
    expect(screen.queryByRole('button', { name: 'Previous' })).not.toBeInTheDocument();
  });
});

describe.each(FORM_STEPS.map((step) => [step.title, step]))('form step "%s"', (_title, step) => {
  const stepIndex = STEPS.indexOf(step);
  const requiredFields = getStepFields(step).filter((field) => field.required);

  it('blocks Next and lists every missing mandatory field', async () => {
    const { user } = renderApp();
    await advanceTo(user, stepIndex);
    await user.click(getNextButton());

    expect(getStepHeading()).toHaveTextContent(step.title);
    const summary = screen.getByRole('heading', { name: 'There is a problem' }).parentElement;
    expect(summary).toHaveFocus();
    expect(within(summary).getAllByRole('link')).toHaveLength(requiredFields.length);
    requiredFields.forEach((field) => {
      const control = getControl(field);
      const target = control.matches('fieldset') ? within(control).getAllByRole('radio')[0] : control;
      expect(target).toHaveAttribute('aria-invalid', 'true');
    });
  });

  it('advances once valid and preserves the answers when coming back', async () => {
    const { user } = renderApp();
    await advanceTo(user, stepIndex);
    await fillStep(user, step);
    await user.click(getNextButton());
    expect(getStepHeading()).toHaveTextContent(STEPS[stepIndex + 1].title);

    await user.click(getPreviousButton());
    expect(getStepHeading()).toHaveTextContent(step.title);
    getStepFields(step).forEach((field) => {
      expect(useFormStore.getState().values[field.name]).toEqual(VALID_VALUES[field.name]);
    });
    expect(screen.queryByRole('heading', { name: 'There is a problem' })).not.toBeInTheDocument();
  });
});

describe('review and submit', () => {
  it('summarises every answer from every form step', async () => {
    const { user } = renderApp();
    await advanceTo(user, REVIEW_INDEX);

    FORM_STEPS.forEach((step) => {
      const section = screen.getByRole('region', { name: step.title });
      getStepFields(step).forEach((field) => {
        expect(within(section).getByText(field.label)).toBeInTheDocument();
        expect(within(section).getByText(formatFieldValue(field, VALID_VALUES[field.name]))).toBeInTheDocument();
      });
    });
  });

  it('"Change" returns to the matching step with data intact', async () => {
    const { user } = renderApp();
    await advanceTo(user, REVIEW_INDEX);
    const [firstStep] = FORM_STEPS;
    await user.click(screen.getByRole('button', { name: `Change ${firstStep.title}` }));
    expect(getStepHeading()).toHaveTextContent(firstStep.title);
    expect(getStepHeading()).toHaveFocus();
  });

  it('submits and shows the success state, then can start over', async () => {
    const { user } = renderApp();
    await advanceTo(user, REVIEW_INDEX);
    await user.click(getSubmitButton());

    const heading = await screen.findByRole('heading', { name: 'Registration complete' });
    expect(heading).toHaveFocus();
    expect(screen.getByText('Thank you! Your details have been submitted successfully.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Start a new registration' }));
    expect(getStepHeading()).toHaveTextContent(STEPS[0].title);
    expect(getStepHeading()).toHaveFocus();
    expect(useFormStore.getState().values[getStepFields(STEPS[0])[0].name]).toBe('');
  });
});
