/**
 * All user-facing copy in one place — easy to review, translate or tweak
 * without touching component code.
 */
import { STEP_STATUS } from './constants.js';

export const LABELS = {
  appTitle: 'Create your account',
  appSubtitle: 'Complete each step to finish your registration.',
  skipLink: 'Skip to form',
  formStepsNav: 'Form steps',
  progress: 'Progress',
  stepCounter: (stepNumber, totalSteps) => `Step ${stepNumber} of ${totalSteps}`,
  progressValueText: (stepNumber, totalSteps, title) => `Step ${stepNumber} of ${totalSteps}: ${title}`,
  stepStatus: {
    [STEP_STATUS.CURRENT]: 'current step',
    [STEP_STATUS.COMPLETE]: 'completed',
    [STEP_STATUS.AVAILABLE]: 'not completed',
    [STEP_STATUS.LOCKED]: 'locked, complete the previous steps first',
  },
  requiredNote: 'Fields marked with an asterisk (*) are required.',
  errorPrefix: 'Error:',
  errorSummaryTitle: 'There is a problem',
  errorSummaryIntro: 'Fix the following before continuing:',
  previous: 'Previous',
  next: 'Next',
  submit: 'Submit',
  submitting: 'Submitting…',
  change: 'Change',
  submitErrorTitle: 'Your form could not be submitted',
  successTitle: 'Registration complete',
  successMessage: 'Thank you! Your details have been submitted successfully.',
  successReference: 'Your reference number is',
  submittedDetails: 'Submitted details',
  startOver: 'Start a new registration',
};
