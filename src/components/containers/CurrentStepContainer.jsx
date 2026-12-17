import { DOM_IDS } from '../../config/domIds.js';
import { useCurrentStep } from '../../hooks/useCurrentStep.js';
import { useFocusOnChange } from '../../hooks/useFocusOnChange.js';
import { getStepComponent } from '../../registry/stepRegistry.js';
import { useFormStore } from '../../store/useFormStore.js';
import { StepHeader } from '../presentational/stepper/StepHeader.jsx';
import { ErrorSummaryContainer } from './ErrorSummaryContainer.jsx';

/** Header + error summary + the body component registered for the step's type. */
export function CurrentStepContainer() {
  const { step, stepIndex, counterLabel } = useCurrentStep();
  const hasFailedAttempt = useFormStore((state) => state.failedAttempts > 0);
  // Move focus to the heading on step change — unless the error summary needs it.
  const headingRef = useFocusOnChange(stepIndex, { skipInitial: true, enabled: !hasFailedAttempt });
  const StepBody = getStepComponent(step.type);

  return (
    <>
      <StepHeader
        headingRef={headingRef}
        headingId={DOM_IDS.stepHeading}
        counter={counterLabel}
        title={step.title}
        accessibleTitle={`${counterLabel}: ${step.title}`}
        description={step.description}
      />
      <ErrorSummaryContainer key={step.id} />
      <StepBody step={step} />
    </>
  );
}
