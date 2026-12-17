import { useFormStore, useSummary } from '../../store/useFormStore.js';
import { SummarySection } from '../presentational/SummarySection.jsx';

/** Review step: displays formatted answers for every form step with "Change" jump links. */
export function ReviewStepContainer() {
  const sections = useSummary();
  const goToStep = useFormStore((state) => state.goToStep);

  return (
    <div className="flex flex-col gap-6">
      {sections.map((section) => (
        <SummarySection
          key={section.stepId}
          headingId={`summary-${section.stepId}`}
          title={section.title}
          items={section.items}
          onEdit={() => goToStep(section.stepIndex)}
        />
      ))}
    </div>
  );
}
