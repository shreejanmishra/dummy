import { DOM_IDS } from '../../config/domIds.js';
import { LABELS } from '../../config/labels.js';
import { useCurrentStep } from '../../hooks/useCurrentStep.js';
import { useFocusOnChange } from '../../hooks/useFocusOnChange.js';
import { focusElementById } from '../../lib/dom.js';
import { getFieldIds } from '../../lib/ids.js';
import { getStepFields } from '../../lib/stepper.js';
import { useFormStore } from '../../store/useFormStore.js';
import { ErrorSummary } from '../presentational/feedback/ErrorSummary.jsx';

/** Lists the current step's errors after a blocked "Next", and takes focus. */
export function ErrorSummaryContainer() {
  const { step } = useCurrentStep();
  const errors = useFormStore((state) => state.errors);
  const failedAttempts = useFormStore((state) => state.failedAttempts);

  const items = getStepFields(step)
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
    });

  const isVisible = failedAttempts > 0 && items.length > 0;
  const summaryRef = useFocusOnChange(failedAttempts, { enabled: isVisible });

  if (!isVisible) return null;

  return (
    <ErrorSummary
      summaryRef={summaryRef}
      titleId={DOM_IDS.errorSummaryTitle}
      title={LABELS.errorSummaryTitle}
      intro={LABELS.errorSummaryIntro}
      items={items}
    />
  );
}
