// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  buildSummary,
  canNavigateTo,
  EMPTY_VALUE_LABEL,
  getFirstInvalidStepIndex,
  getInitialValues,
  getProgressPercent,
  getStepStatus,
} from '../../src/lib/stepper.js';

const steps = [
  { id: 'a', title: 'A', type: 'form', fields: [{ name: 'one', label: 'One', type: 'text', required: true }] },
  { id: 'b', title: 'B', type: 'form', fields: [{ name: 'two', label: 'Two', type: 'checkbox', required: true }] },
  {
    id: 'c',
    title: 'C',
    type: 'form',
    fields: [{ name: 'three', label: 'Three', type: 'select', options: [{ value: 'x', label: 'Ex' }] }],
  },
  { id: 'r', title: 'Review', type: 'review' },
];

describe('stepper helpers', () => {
  it('builds initial values from field types and defaults', () => {
    expect(getInitialValues(steps)).toEqual({ one: '', two: false, three: '' });
  });

  it('finds the first invalid step', () => {
    expect(getFirstInvalidStepIndex(steps, { one: '', two: false })).toBe(0);
    expect(getFirstInvalidStepIndex(steps, { one: 'x', two: false })).toBe(1);
    expect(getFirstInvalidStepIndex(steps, { one: 'x', two: true })).toBe(-1);
  });

  it('only allows navigating to reached steps whose predecessors are valid', () => {
    const values = { one: 'x', two: false };
    expect(canNavigateTo(0, { steps, values, furthestStepIndex: 3 })).toBe(true);
    expect(canNavigateTo(1, { steps, values, furthestStepIndex: 3 })).toBe(true);
    expect(canNavigateTo(2, { steps, values, furthestStepIndex: 3 })).toBe(false);
    expect(canNavigateTo(2, { steps, values: { one: 'x', two: true }, furthestStepIndex: 1 })).toBe(false);
    expect(canNavigateTo(9, { steps, values, furthestStepIndex: 3 })).toBe(false);
  });

  it('derives step statuses', () => {
    const ctx = { steps, values: { one: 'x', two: true }, currentStepIndex: 1, furthestStepIndex: 2 };
    expect(getStepStatus(0, ctx)).toBe('complete');
    expect(getStepStatus(1, ctx)).toBe('current');
    expect(getStepStatus(2, ctx)).toBe('available');
    expect(getStepStatus(3, ctx)).toBe('locked');
  });

  it('computes progress for any number of steps', () => {
    expect(getProgressPercent(0, 3)).toBe(33);
    expect(getProgressPercent(2, 3)).toBe(100);
    expect(getProgressPercent(4, 10)).toBe(50);
    expect(getProgressPercent(0, 0)).toBe(0);
  });
});

describe('buildSummary', () => {
  it('creates a section per form step with formatted values', () => {
    const summary = buildSummary(steps, { one: '  hi ', two: true, three: 'x' });
    expect(summary.map((section) => section.stepId)).toEqual(['a', 'b', 'c']);
    expect(summary.map((section) => section.items[0].value)).toEqual(['hi', 'Yes', 'Ex']);
  });

  it('labels missing optional values', () => {
    expect(buildSummary(steps, { three: '' })[2].items[0].value).toBe(EMPTY_VALUE_LABEL);
  });
});
