import { useFocusOnChange } from '../../hooks/useFocusOnChange.js';
import {
  focusElementById,
  getFieldIds,
  getProgressPercent,
  getStepFields,
  getStepStatus,
} from '../../lib/stepper.js';
import { useFormStore } from '../../store/useFormStore.js';
import { StepperShell } from '../presentational/StepperShell.jsx';
import { StepProgress } from '../presentational/StepProgress.jsx';
import { FormStepContainer } from './FormStepContainer.jsx';
import { ReviewStepContainer } from './ReviewStepContainer.jsx';
import { SuccessContainer } from './SuccessContainer.jsx';

export const STEP_COMPONENTS = {
  form: FormStepContainer,
  review: ReviewStepContainer,
};

const STATUS_LABELS = {
  current: 'current step',
  complete: 'completed',
  available: 'not completed',
  locked: 'locked, complete the previous steps first',
};

/**
 * Main functional controller for the multi-step form.
 * Reads state from `useFormStore` and passes computed props into dumb UI components.
 */
export function FormStepperContainer() {
  const isSubmitted = useFormStore((state) => state.isSubmitted);
  const steps = useFormStore((state) => state.steps);
  const currentStepIndex = useFormStore((state) => state.currentStepIndex);
  const furthestStepIndex = useFormStore((state) => state.furthestStepIndex);
  const values = useFormStore((state) => state.values);
  const errors = useFormStore((state) => state.errors);
  const failedAttempts = useFormStore((state) => state.failedAttempts);
  const nextStep = useFormStore((state) => state.nextStep);
  const prevStep = useFormStore((state) => state.prevStep);
  const goToStep = useFormStore((state) => state.goToStep);
  const submit = useFormStore((state) => state.submit);

  const step = steps[currentStepIndex];
  const totalSteps = steps.length;
  const stepNumber = currentStepIndex + 1;
  const counter = `Step ${stepNumber} of ${totalSteps}`;
  const isLastStep = currentStepIndex === totalSteps - 1;

  const errorItems =
    failedAttempts > 0
      ? getStepFields(step)
          .filter((field) => errors[field.name])
          .map((field) => {
            const { focusId } = getFieldIds(field);
            return {
              name: field.name,
              message: errors[field.name],
              href: `#${focusId}`,
              onSelect: (event) => {
                event.preventDefault();
                focusElementById(focusId);
              },
            };
          })
      : [];

  const headingRef = useFocusOnChange(currentStepIndex, {
    skipInitial: true,
    enabled: !isSubmitted && failedAttempts === 0,
  });
  const errorSummaryRef = useFocusOnChange(failedAttempts, {
    enabled: !isSubmitted && errorItems.length > 0,
  });

  if (isSubmitted) return <SuccessContainer />;

  const context = { steps, values, currentStepIndex, furthestStepIndex };
  const stepItems = steps.map((item, index) => {
    const status = getStepStatus(index, context);
    return {
      id: item.id,
      number: index + 1,
      title: item.title,
      status,
      statusLabel: STATUS_LABELS[status],
      disabled: status === 'locked',
      ariaCurrent: status === 'current' ? 'step' : undefined,
      onSelect: () => goToStep(index),
    };
  });

  const StepBody = STEP_COMPONENTS[step.type];
  if (!StepBody) throw new Error(`Unsupported step type "${step.type}".`);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isLastStep) submit();
    else nextStep();
  };

  return (
    <StepperShell
      onSubmit={handleSubmit}
      progress={
        <StepProgress
          counter={counter}
          progressPercent={getProgressPercent(currentStepIndex, totalSteps)}
          progressValueText={`${counter}: ${step.title}`}
          steps={stepItems}
        />
      }
      headingRef={headingRef}
      counter={counter}
      title={step.title}
      description={step.description}
      errorSummaryRef={errorSummaryRef}
      errors={errorItems}
      showPrevious={currentStepIndex > 0}
      onPrevious={prevStep}
      primaryLabel={isLastStep ? 'Submit' : 'Next'}
    >
      <StepBody step={step} />
    </StepperShell>
  );
}
