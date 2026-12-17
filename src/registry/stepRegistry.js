/**
 * Maps each STEP_TYPE to the container that renders the step body.
 * A step with a bespoke UI = one container + one line here + a config entry.
 */
import { FormStepContainer } from '../components/containers/FormStepContainer.jsx';
import { ReviewStepContainer } from '../components/containers/ReviewStepContainer.jsx';
import { STEP_TYPES } from '../config/constants.js';

export const STEP_REGISTRY = {
  [STEP_TYPES.FORM]: FormStepContainer,
  [STEP_TYPES.REVIEW]: ReviewStepContainer,
};

export function getStepComponent(type) {
  const component = STEP_REGISTRY[type];
  if (!component) throw new Error(`No component registered for step type "${type}".`);
  return component;
}
