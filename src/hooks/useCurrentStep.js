import { LABELS } from '../config/labels.js';
import { useFormStore } from '../store/useFormStore.js';

/** Current step plus position info. Shared by the header, progress and error summary. */
export function useCurrentStep() {
  const steps = useFormStore((state) => state.steps);
  const stepIndex = useFormStore((state) => state.currentStepIndex);
  const totalSteps = steps.length;

  return {
    step: steps[stepIndex],
    stepIndex,
    totalSteps,
    counterLabel: LABELS.stepCounter(stepIndex + 1, totalSteps),
  };
}
