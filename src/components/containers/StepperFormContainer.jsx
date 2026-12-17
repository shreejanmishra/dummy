import { DOM_IDS } from '../../config/domIds.js';
import { useStepNavigation } from '../../hooks/useStepNavigation.js';
import { StepperLayout } from '../presentational/stepper/StepperLayout.jsx';
import { CurrentStepContainer } from './CurrentStepContainer.jsx';
import { NavigationContainer } from './NavigationContainer.jsx';
import { StepProgressContainer } from './StepProgressContainer.jsx';

/** Wires the native form submit (button click or Enter key) to "next" / "submit". */
export function StepperFormContainer() {
  const { advance } = useStepNavigation();

  const handleSubmit = (event) => {
    event.preventDefault();
    advance();
  };

  return (
    <StepperLayout
      onSubmit={handleSubmit}
      labelledBy={DOM_IDS.stepHeading}
      progress={<StepProgressContainer />}
      navigation={<NavigationContainer />}
    >
      <CurrentStepContainer />
    </StepperLayout>
  );
}
