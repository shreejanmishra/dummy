import { STEP_STATUS } from '../../config/constants.js';
import { DOM_IDS } from '../../config/domIds.js';
import { LABELS } from '../../config/labels.js';
import { useCurrentStep } from '../../hooks/useCurrentStep.js';
import { getProgressPercent, getStepStatus } from '../../lib/stepper.js';
import { useFormStore } from '../../store/useFormStore.js';
import { ProgressBar } from '../presentational/stepper/ProgressBar.jsx';
import { StepIndicator } from '../presentational/stepper/StepIndicator.jsx';
import { Stack } from '../presentational/ui/Stack.jsx';

/** Progress bar + clickable step list, derived entirely from the store. */
export function StepProgressContainer() {
  const steps = useFormStore((state) => state.steps);
  const values = useFormStore((state) => state.values);
  const furthestStepIndex = useFormStore((state) => state.furthestStepIndex);
  const goToStep = useFormStore((state) => state.goToStep);
  const { step, stepIndex, totalSteps, counterLabel } = useCurrentStep();

  const context = { steps, values, currentStepIndex: stepIndex, furthestStepIndex };
  const items = steps.map((item, index) => {
    const status = getStepStatus(index, context);
    return {
      id: item.id,
      number: index + 1,
      title: item.title,
      status,
      statusLabel: LABELS.stepStatus[status],
      disabled: status === STEP_STATUS.LOCKED,
      ariaCurrent: status === STEP_STATUS.CURRENT ? 'step' : undefined,
      onSelect: () => goToStep(index),
    };
  });

  return (
    <Stack>
      <ProgressBar
        labelId={DOM_IDS.progressLabel}
        label={`${LABELS.progress}: ${counterLabel}`}
        value={getProgressPercent(stepIndex, totalSteps)}
        valueText={LABELS.progressValueText(stepIndex + 1, totalSteps, step.title)}
      />
      <StepIndicator label={LABELS.formStepsNav} items={items} />
    </Stack>
  );
}
