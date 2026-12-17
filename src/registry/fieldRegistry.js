/**
 * Maps each FIELD_TYPE to the presentational component that renders it and
 * the function that extracts its value from a change event.
 * Adding a new kind of input = one component + one line here.
 */
import { CheckboxField } from '../components/presentational/form/CheckboxField.jsx';
import { RadioGroupField } from '../components/presentational/form/RadioGroupField.jsx';
import { SelectField } from '../components/presentational/form/SelectField.jsx';
import { TextAreaField } from '../components/presentational/form/TextAreaField.jsx';
import { TextField } from '../components/presentational/form/TextField.jsx';
import { FIELD_TYPES } from '../config/constants.js';

const fromValue = (event) => event.target.value;
const fromChecked = (event) => event.target.checked;

export const FIELD_REGISTRY = {
  [FIELD_TYPES.TEXT]: { component: TextField, getEventValue: fromValue },
  [FIELD_TYPES.EMAIL]: { component: TextField, getEventValue: fromValue },
  [FIELD_TYPES.TEL]: { component: TextField, getEventValue: fromValue },
  [FIELD_TYPES.DATE]: { component: TextField, getEventValue: fromValue },
  [FIELD_TYPES.TEXTAREA]: { component: TextAreaField, getEventValue: fromValue },
  [FIELD_TYPES.SELECT]: { component: SelectField, getEventValue: fromValue },
  [FIELD_TYPES.RADIO]: { component: RadioGroupField, getEventValue: fromValue },
  [FIELD_TYPES.CHECKBOX]: { component: CheckboxField, getEventValue: fromChecked },
};

export function getFieldRenderer(type) {
  const renderer = FIELD_REGISTRY[type];
  if (!renderer) throw new Error(`No renderer registered for field type "${type}".`);
  return renderer;
}
