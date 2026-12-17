import { INPUT_CLASS } from '../styles.js';
import { FormField } from './FormField.jsx';

export function TextAreaField({
  id,
  name,
  label,
  hint,
  hintId,
  error,
  errorId,
  value,
  onChange,
  onBlur,
  required,
  invalid,
  describedBy,
  placeholder,
}) {
  return (
    <FormField id={id} label={label} required={required} hint={hint} hintId={hintId} error={error} errorId={errorId}>
      <textarea
        id={id}
        name={name}
        rows={4}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        placeholder={placeholder}
        className={`${INPUT_CLASS} resize-y`}
      />
    </FormField>
  );
}
