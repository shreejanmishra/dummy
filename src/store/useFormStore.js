import { STEPS } from '../config/steps.js';
import { submitForm } from '../services/submitForm.js';
import { createFormStore } from './createFormStore.js';

/** The single source of truth for the whole stepper. */
export const useFormStore = createFormStore({ steps: STEPS, onSubmit: submitForm });
