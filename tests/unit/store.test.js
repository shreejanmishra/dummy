// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { SUBMIT_STATUS } from '../../src/config/constants.js';
import { createFormStore } from '../../src/store/createFormStore.js';

const steps = [
  {
    id: 'a',
    title: 'A',
    type: 'form',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'email', rules: [{ type: 'email' }] },
    ],
  },
  { id: 'b', title: 'B', type: 'form', fields: [{ name: 'agree', label: 'Agree', type: 'checkbox', required: true }] },
  { id: 'r', title: 'Review', type: 'review' },
];

const makeStore = (onSubmit = vi.fn().mockResolvedValue({ id: 'ref-1' })) => createFormStore({ steps, onSubmit });

describe('createFormStore', () => {
  it('rejects an invalid config up front', () => {
    expect(() => createFormStore({ steps: [], onSubmit: vi.fn() })).toThrow(/Invalid step configuration/);
  });

  it('blocks Next when required fields are missing and records errors', () => {
    const store = makeStore();
    expect(store.getState().nextStep()).toBe(false);
    expect(store.getState().currentStepIndex).toBe(0);
    expect(store.getState().errors).toEqual({ name: 'Name is required.' });
    expect(store.getState().failedAttempts).toBe(1);
  });

  it('advances when valid and preserves values going back and forth', () => {
    const store = makeStore();
    store.getState().setFieldValue('name', 'Ada');
    expect(store.getState().nextStep()).toBe(true);
    expect(store.getState().currentStepIndex).toBe(1);
    expect(store.getState().failedAttempts).toBe(0);
    store.getState().prevStep();
    expect(store.getState().currentStepIndex).toBe(0);
    expect(store.getState().values.name).toBe('Ada');
  });

  it('shows format errors on blur but defers "required" errors', () => {
    const store = makeStore();
    store.getState().touchField('name');
    expect(store.getState().errors.name).toBeUndefined();
    store.getState().setFieldValue('email', 'bad');
    store.getState().touchField('email');
    expect(store.getState().errors.email).toMatch(/valid email/);
    store.getState().setFieldValue('email', 'a@b.co');
    expect(store.getState().errors.email).toBeUndefined(); // live re-validation once touched
  });

  it('refuses to jump to locked steps', () => {
    const store = makeStore();
    expect(store.getState().goToStep(2)).toBe(false);
    store.getState().setFieldValue('name', 'Ada');
    store.getState().nextStep();
    store.getState().prevStep();
    expect(store.getState().goToStep(1)).toBe(true);
    expect(store.getState().goToStep(2)).toBe(false); // step "b" not yet valid
  });

  it('submits valid data and enters the success state', async () => {
    const onSubmit = vi.fn().mockResolvedValue({ id: 'ref-1' });
    const store = makeStore(onSubmit);
    store.getState().setFieldValue('name', 'Ada');
    store.getState().setFieldValue('agree', true);
    expect(await store.getState().submit()).toBe(true);
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Ada', email: '', agree: true });
    expect(store.getState().submitStatus).toBe(SUBMIT_STATUS.SUCCESS);
    expect(store.getState().submissionId).toBe('ref-1');
  });

  it('sends the user to the first invalid step if submit validation fails', async () => {
    const store = makeStore();
    store.getState().setFieldValue('name', 'Ada');
    expect(await store.getState().submit()).toBe(false);
    expect(store.getState().currentStepIndex).toBe(1);
    expect(store.getState().errors).toEqual({ agree: 'Agree is required.' });
  });

  it('exposes a submit error when the request fails', async () => {
    const store = makeStore(vi.fn().mockRejectedValue(new Error('Network down')));
    store.getState().setFieldValue('name', 'Ada');
    store.getState().setFieldValue('agree', true);
    await store.getState().submit();
    expect(store.getState().submitStatus).toBe(SUBMIT_STATUS.ERROR);
    expect(store.getState().submitError).toBe('Network down');
  });

  it('resets to a clean state', () => {
    const store = makeStore();
    store.getState().setFieldValue('name', 'Ada');
    store.getState().nextStep();
    store.getState().reset();
    expect(store.getState()).toMatchObject({ currentStepIndex: 0, furthestStepIndex: 0, values: { name: '' }, errors: {} });
  });
});
