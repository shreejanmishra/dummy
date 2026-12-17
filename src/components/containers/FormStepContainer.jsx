import { LABELS } from '../../config/labels.js';
import { getStepFields } from '../../lib/stepper.js';
import { FieldList } from '../presentational/form/FieldList.jsx';
import { FieldContainer } from './FieldContainer.jsx';

/** Renders every field declared for a form step, in config order. */
export function FormStepContainer({ step }) {
  return (
    <FieldList requiredNote={LABELS.requiredNote}>
      {getStepFields(step).map((field) => (
        <FieldContainer key={field.name} field={field} />
      ))}
    </FieldList>
  );
}
