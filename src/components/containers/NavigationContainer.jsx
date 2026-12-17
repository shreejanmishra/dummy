import { LABELS } from '../../config/labels.js';
import { useStepNavigation } from '../../hooks/useStepNavigation.js';
import { StepNavigation } from '../presentational/stepper/StepNavigation.jsx';

function getPrimaryLabel({ isLastStep, isSubmitting }) {
  if (isSubmitting) return LABELS.submitting;
  return isLastStep ? LABELS.submit : LABELS.next;
}

export function NavigationContainer() {
  const navigation = useStepNavigation();

  return (
    <StepNavigation
      showPrevious={!navigation.isFirstStep}
      previousLabel={LABELS.previous}
      onPrevious={navigation.prevStep}
      primaryLabel={getPrimaryLabel(navigation)}
      isBusy={navigation.isSubmitting}
    />
  );
}
