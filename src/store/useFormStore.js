import { create } from 'zustand';
import { STEPS } from '../config/steps.js';
import {
  buildSummary,
  canNavigateTo,
  getAllFields,
  getFirstInvalidStepIndex,
  getInitialValues,
  getStepFields,
  validateStep,
} from '../lib/stepper.js';
import { hasErrors, isEmpty, validateField, validateFields } from '../lib/validation.js';

function buildInitialState(steps) {
  return {
    steps,
    currentStepIndex: 0,
    furthestStepIndex: 0,
    values: getInitialValues(steps),
    errors: {},
    touched: {},
    failedAttempts: 0,
    isSubmitted: false,
  };
}

function setError(errors, name, message) {
  const next = { ...errors };
  if (message) next[name] = message;
  else delete next[name];
  return next;
}

/**
 * Zustand store factory (exported so tests can run isolated step configurations).
 */
export function createFormStore(initialSteps = STEPS) {
  return create((set, get) => {
    const validateByName = (name, values) => {
      const field = getAllFields(get().steps).find((item) => item.name === name);
      return field ? validateField(field, values[name], values) : null;
    };

    const moveTo = (index) =>
      set((state) => ({
        currentStepIndex: index,
        furthestStepIndex: Math.max(state.furthestStepIndex, index),
        failedAttempts: 0,
      }));

    return {
      ...buildInitialState(initialSteps),

      setFieldValue: (name, value) =>
        set((state) => {
          const values = { ...state.values, [name]: value };
          const errors = state.touched[name] ? setError(state.errors, name, validateByName(name, values)) : state.errors;
          return { values, errors };
        }),

      touchField: (name) =>
        set((state) => {
          const touched = { ...state.touched, [name]: true };
          if (isEmpty(state.values[name]) && !state.errors[name]) return { touched };
          return { touched, errors: setError(state.errors, name, validateByName(name, state.values)) };
        }),

      nextStep: () => {
        const { steps, currentStepIndex, values, errors, touched } = get();
        const step = steps[currentStepIndex];
        const fields = getStepFields(step);
        const stepErrors = validateStep(step, values);

        const nextErrors = { ...errors };
        fields.forEach((field) => delete nextErrors[field.name]);
        Object.assign(nextErrors, stepErrors);

        const nextTouched = { ...touched, ...Object.fromEntries(fields.map((field) => [field.name, true])) };

        if (hasErrors(stepErrors)) {
          set((state) => ({ errors: nextErrors, touched: nextTouched, failedAttempts: state.failedAttempts + 1 }));
          return false;
        }
        if (currentStepIndex >= steps.length - 1) return false;

        set({ errors: nextErrors, touched: nextTouched });
        moveTo(currentStepIndex + 1);
        return true;
      },

      prevStep: () => {
        const { currentStepIndex } = get();
        if (currentStepIndex === 0) return false;
        moveTo(currentStepIndex - 1);
        return true;
      },

      goToStep: (index) => {
        if (!canNavigateTo(index, get())) return false;
        moveTo(index);
        return true;
      },

      submit: () => {
        const { steps, values, touched } = get();
        const fields = getAllFields(steps);
        const errors = validateFields(fields, values);

        if (hasErrors(errors)) {
          set((state) => ({
            errors,
            touched: { ...touched, ...Object.fromEntries(fields.map((field) => [field.name, true])) },
            currentStepIndex: getFirstInvalidStepIndex(steps, values),
            failedAttempts: state.failedAttempts + 1,
          }));
          return false;
        }

        set({ isSubmitted: true });
        return true;
      },

      reset: () => set(buildInitialState(get().steps)),
    };
  });
}

/** Single source of truth for the application. */
export const useFormStore = createFormStore(STEPS);

/** Shared selector deriving formatted summary sections for Review & Success screens. */
export function useSummary() {
  const steps = useFormStore((state) => state.steps);
  const values = useFormStore((state) => state.values);
  return buildSummary(steps, values);
}
