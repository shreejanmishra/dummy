import { SUBMIT_STATUS } from '../config/constants.js';
import { useFormStore } from '../store/useFormStore.js';

/** Navigation state + actions. Shared by the <form> submit handler and the button bar. */
export function useStepNavigation() {
  const stepIndex = useFormStore((state) => state.currentStepIndex);
  const totalSteps = useFormStore((state) => state.steps.length);
  const isSubmitting = useFormStore((state) => state.submitStatus === SUBMIT_STATUS.SUBMITTING);
  const nextStep = useFormStore((state) => state.nextStep);
  const prevStep = useFormStore((state) => state.prevStep);
  const submit = useFormStore((state) => state.submit);

  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === totalSteps - 1;

  return {
    isFirstStep,
    isLastStep,
    isSubmitting,
    prevStep,
    /** "Next" on every step except the last, where it submits. */
    advance: isLastStep ? submit : nextStep,
  };
}
