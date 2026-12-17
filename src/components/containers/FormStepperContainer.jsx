import { SUBMIT_STATUS } from '../../config/constants.js';
import { useFormStore } from '../../store/useFormStore.js';
import { StepperFormContainer } from './StepperFormContainer.jsx';
import { SuccessContainer } from './SuccessContainer.jsx';

/** Top-level switch: the wizard while editing, the confirmation once submitted. */
export function FormStepperContainer() {
  const isSubmitted = useFormStore((state) => state.submitStatus === SUBMIT_STATUS.SUCCESS);
  return isSubmitted ? <SuccessContainer /> : <StepperFormContainer />;
}
