/**
 * Automated WCAG checks (axe-core) on every screen, including error states.
 * Colour contrast can't be computed in jsdom, so it's covered by contrast.test.js.
 */
import { screen } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import { LABELS } from '../../src/config/labels.js';
import { STEPS } from '../../src/config/steps.js';
import { advanceTo, getNextButton, REVIEW_INDEX, renderApp } from '../utils/stepperDriver.jsx';

async function expectNoViolations(container) {
  const results = await axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  const summary = results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target).join(', ')})`);
  expect(summary).toEqual([]);
}

describe('axe accessibility audit', () => {
  it.each(STEPS.map((step, index) => [step.title, index]))('"%s" step has no violations', async (_title, index) => {
    const { user, container } = renderApp();
    await advanceTo(user, index);
    await expectNoViolations(container);
  });

  it('error state has no violations', async () => {
    const { user, container } = renderApp();
    await user.click(getNextButton());
    await expectNoViolations(container);
  });

  it('success state has no violations', async () => {
    const { user, container } = renderApp();
    await advanceTo(user, REVIEW_INDEX);
    await user.click(screen.getByRole('button', { name: LABELS.submit }));
    await screen.findByRole('heading', { name: LABELS.successTitle });
    await expectNoViolations(container);
  });
});
