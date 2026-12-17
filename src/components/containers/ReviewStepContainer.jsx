import { DOM_IDS } from '../../config/domIds.js';
import { LABELS } from '../../config/labels.js';
import { useSummary } from '../../hooks/useSummary.js';
import { useFormStore } from '../../store/useFormStore.js';
import { SummarySection } from '../presentational/review/SummarySection.jsx';
import { Alert } from '../presentational/ui/Alert.jsx';
import { Stack } from '../presentational/ui/Stack.jsx';

/** Review screen: one summary block per form step, each with a "Change" link. */
export function ReviewStepContainer() {
  const sections = useSummary();
  const goToStep = useFormStore((state) => state.goToStep);
  const submitError = useFormStore((state) => state.submitError);

  return (
    <Stack>
      {submitError && <Alert title={LABELS.submitErrorTitle}>{submitError}</Alert>}
      {sections.map((section) => (
        <SummarySection
          key={section.stepId}
          headingId={DOM_IDS.summaryHeading(section.stepId)}
          title={section.title}
          items={section.items}
          editLabel={LABELS.change}
          editAriaLabel={`${LABELS.change} ${section.title}`}
          onEdit={() => goToStep(section.stepIndex)}
        />
      ))}
    </Stack>
  );
}
