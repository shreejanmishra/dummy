import { useField } from '../../hooks/useField.js';
import { getFieldRenderer } from '../../registry/fieldRegistry.js';

/** Connects one config field to the store and picks its presentational component. */
export function FieldContainer({ field }) {
  const fieldProps = useField(field);
  const { component: Field } = getFieldRenderer(field.type);
  return <Field {...fieldProps} />;
}
