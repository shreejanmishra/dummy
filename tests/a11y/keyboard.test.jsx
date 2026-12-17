/** Keyboard-only operation of the stepper. */
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LABELS } from '../../src/config/labels.js';
import { STEPS } from '../../src/config/steps.js';
import { getStepFields } from '../../src/lib/stepper.js';
import { advanceTo, FORM_STEPS, getControl, getStepHeading, renderApp } from '../utils/stepperDriver.jsx';

describe('keyboard navigation', () => {
  it('starts with a skip link as the first tab stop', async () => {
    const { user } = renderApp();
    await user.tab();
    expect(screen.getByRole('link', { name: LABELS.skipLink })).toHaveFocus();
  });

  it('pressing Enter in a field submits the step (validation runs)', async () => {
    const { user } = renderApp();
    const firstField = getStepFields(STEPS[0])[0];
    await user.click(getControl(firstField));
    await user.keyboard('{Enter}');
    expect(screen.getByRole('heading', { name: LABELS.errorSummaryTitle }).parentElement).toHaveFocus();
  });

  it('error summary links move focus to the invalid field', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: LABELS.next }));
    const [firstLink] = screen.getAllByRole('link', { name: /required/i });
    await user.click(firstLink);
    expect(getControl(getStepFields(STEPS[0]).find((field) => field.required))).toHaveFocus();
  });

  it('moves focus to the new step heading after Next and Previous', async () => {
    const { user } = renderApp();
    await advanceTo(user, 1);
    expect(getStepHeading()).toHaveFocus();
    await user.click(screen.getByRole('button', { name: LABELS.previous }));
    expect(getStepHeading()).toHaveFocus();
  });

  it('completed steps in the progress indicator are reachable with the keyboard', async () => {
    const { user } = renderApp();
    await advanceTo(user, FORM_STEPS.length);
    const firstStepButton = screen.getByRole('button', { name: new RegExp(`^${STEPS[0].title}, completed`) });
    firstStepButton.focus();
    await user.keyboard('{Enter}');
    expect(getStepHeading()).toHaveTextContent(STEPS[0].title);
  });
});
