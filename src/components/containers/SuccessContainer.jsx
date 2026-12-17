import { flushSync } from 'react-dom';
import { DOM_IDS } from '../../config/domIds.js';
import { LABELS } from '../../config/labels.js';
import { useFocusOnChange } from '../../hooks/useFocusOnChange.js';
import { useSummary } from '../../hooks/useSummary.js';
import { focusElementById } from '../../lib/dom.js';
import { useFormStore } from '../../store/useFormStore.js';
import { SuccessPanel } from '../presentational/feedback/SuccessPanel.jsx';
import { SummarySection } from '../presentational/review/SummarySection.jsx';
import { Stack } from '../presentational/ui/Stack.jsx';

/** Confirmation screen: focuses its heading on mount and shows a read-only summary. */
export function SuccessContainer() {
  const sections = useSummary();
  const submissionId = useFormStore((state) => state.submissionId);
  const reset = useFormStore((state) => state.reset);
  const headingRef = useFocusOnChange('success');

  // Render the fresh form synchronously, then put keyboard focus on its first heading.
  const handleStartOver = () => {
    flushSync(reset);
    focusElementById(DOM_IDS.stepHeading);
  };

  return (
    <SuccessPanel
      headingRef={headingRef}
      title={LABELS.successTitle}
      message={LABELS.successMessage}
      referenceLabel={LABELS.successReference}
      reference={submissionId}
      actionLabel={LABELS.startOver}
      onAction={handleStartOver}
    >
      <Stack>
        {sections.map((section) => (
          <SummarySection
            key={section.stepId}
            headingId={DOM_IDS.summaryHeading(section.stepId)}
            title={section.title}
            items={section.items}
          />
        ))}
      </Stack>
    </SuccessPanel>
  );
}
