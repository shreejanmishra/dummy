import { flushSync } from 'react-dom';
import { useFocusOnChange } from '../../hooks/useFocusOnChange.js';
import { focusElementById } from '../../lib/stepper.js';
import { useFormStore, useSummary } from '../../store/useFormStore.js';
import { SuccessPanel } from '../presentational/SuccessPanel.jsx';
import { SummarySection } from '../presentational/SummarySection.jsx';

/** Post-submission confirmation screen with read-only summary and reset action. */
export function SuccessContainer() {
  const sections = useSummary();
  const reset = useFormStore((state) => state.reset);
  const headingRef = useFocusOnChange('success');

  const handleReset = () => {
    flushSync(reset);
    focusElementById('step-heading');
  };

  return (
    <SuccessPanel headingRef={headingRef} onReset={handleReset}>
      <div className="flex flex-col gap-6">
        {sections.map((section) => (
          <SummarySection
            key={section.stepId}
            headingId={`summary-${section.stepId}`}
            title={section.title}
            items={section.items}
          />
        ))}
      </div>
    </SuccessPanel>
  );
}
