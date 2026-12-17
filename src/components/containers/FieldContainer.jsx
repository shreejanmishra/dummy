import { useField } from '../../hooks/useField.js';
import {
  CheckboxField,
  RadioGroupField,
  SelectField,
  TextAreaField,
  TextField,
} from '../presentational/FormControls.jsx';

export const FIELD_COMPONENTS = {
  text: TextField,
  email: TextField,
  tel: TextField,
  date: TextField,
  textarea: TextAreaField,
  select: SelectField,
  radio: RadioGroupField,
  checkbox: CheckboxField,
};

/** Connects one declarative field config to Zustand and renders its dumb control. */
export function FieldContainer({ field }) {
  const fieldProps = useField(field);
  const Control = FIELD_COMPONENTS[field.type];
  if (!Control) throw new Error(`Unsupported field type "${field.type}".`);
  return <Control {...fieldProps} />;
}
