import { getStepFields } from '../../lib/stepper.js';
import { FieldContainer } from './FieldContainer.jsx';

/** Renders every field declared for a form step. */
export function FormStepContainer({ step }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-ink-muted">Fields marked with an asterisk (*) are required.</p>
      {getStepFields(step).map((field) => (
        <FieldContainer key={field.name} field={field} />
      ))}
    </div>
  );
}
