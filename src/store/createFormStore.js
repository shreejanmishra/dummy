import { create } from 'zustand';
import { SUBMIT_STATUS } from '../config/constants.js';
import { assertValidConfig } from '../lib/configValidation.js';
import {
  canNavigateTo,
  findField,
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
    // Incremented on every blocked attempt to continue; drives the error summary + its focus.
    failedAttempts: 0,
    submitStatus: SUBMIT_STATUS.IDLE,
    submitError: null,
    submissionId: null,
  };
}

/** Return a copy of `errors` with the message for `name` set or removed. */
function setError(errors, name, message) {
  const next = { ...errors };
  if (message) next[name] = message;
  else delete next[name];
  return next;
}

/** Replace the errors for `fields` with `fieldErrors`, leaving other errors untouched. */
function replaceErrors(errors, fields, fieldErrors) {
  const next = { ...errors };
  fields.forEach((field) => delete next[field.name]);
  return { ...next, ...fieldErrors };
}

function markTouched(touched, fields) {
  return { ...touched, ...Object.fromEntries(fields.map((field) => [field.name, true])) };
}

/**
 * Factory for the form store. The app uses a single instance (see useFormStore.js);
 * tests can create isolated instances with any step config / submit handler.
 *
 * @param {{ steps: object[], onSubmit: (values: object) => Promise<unknown> }} options
 */
export function createFormStore({ steps, onSubmit }) {
  assertValidConfig(steps);

  return create((set, get) => {
    const validateByName = (name, values) => {
      const field = findField(get().steps, name);
      return field ? validateField(field, values[name], values) : null;
    };

    const moveTo = (index) =>
      set((state) => ({
        currentStepIndex: index,
        furthestStepIndex: Math.max(state.furthestStepIndex, index),
        failedAttempts: 0,
      }));

    return {
      ...buildInitialState(steps),

      /** Update a value. Once a field has been touched it re-validates live. */
      setFieldValue: (name, value) =>
        set((state) => {
          const values = { ...state.values, [name]: value };
          const errors = state.touched[name] ? setError(state.errors, name, validateByName(name, values)) : state.errors;
          return { values, errors };
        }),

      /**
       * Mark a field as touched (on blur). Format errors appear immediately, but
       * "required" errors wait until the user tries to continue.
       */
      touchField: (name) =>
        set((state) => {
          const touched = { ...state.touched, [name]: true };
          const silentlyEmpty = isEmpty(state.values[name]) && !state.errors[name];
          if (silentlyEmpty) return { touched };
          return { touched, errors: setError(state.errors, name, validateByName(name, state.values)) };
        }),

      /** Validate the current step and advance. Returns true when it moved. */
      nextStep: () => {
        const { steps: allSteps, currentStepIndex, values, errors, touched } = get();
        const step = allSteps[currentStepIndex];
        const fields = getStepFields(step);
        const stepErrors = validateStep(step, values);
        const nextState = { errors: replaceErrors(errors, fields, stepErrors), touched: markTouched(touched, fields) };

        if (hasErrors(stepErrors)) {
          set((state) => ({ ...nextState, failedAttempts: state.failedAttempts + 1 }));
          return false;
        }
        if (currentStepIndex >= allSteps.length - 1) return false;

        set(nextState);
        moveTo(currentStepIndex + 1);
        return true;
      },

      prevStep: () => {
        const { currentStepIndex } = get();
        if (currentStepIndex === 0) return false;
        moveTo(currentStepIndex - 1);
        return true;
      },

      /** Jump to a step (progress indicator / "Change" links). Locked steps are refused. */
      goToStep: (index) => {
        if (!canNavigateTo(index, get())) return false;
        moveTo(index);
        return true;
      },

      /** Validate everything and submit. Returns true on success. */
      submit: async () => {
        const { steps: allSteps, values, touched, submitStatus } = get();
        if (submitStatus === SUBMIT_STATUS.SUBMITTING) return false;

        const fields = getAllFields(allSteps);
        const errors = validateFields(fields, values);
        if (hasErrors(errors)) {
          set((state) => ({
            errors,
            touched: markTouched(touched, fields),
            currentStepIndex: getFirstInvalidStepIndex(allSteps, values),
            failedAttempts: state.failedAttempts + 1,
          }));
          return false;
        }

        set({ submitStatus: SUBMIT_STATUS.SUBMITTING, submitError: null });
        try {
          const result = await onSubmit(values);
          set({ submitStatus: SUBMIT_STATUS.SUCCESS, submissionId: result?.id ?? null });
          return true;
        } catch (error) {
          set({
            submitStatus: SUBMIT_STATUS.ERROR,
            submitError: error?.message || 'Something went wrong. Please try again.',
          });
          return false;
        }
      },

      /** Clear everything and start again. */
      reset: () => set(buildInitialState(get().steps)),
    };
  });
}
