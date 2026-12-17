import { INPUT_CLASS } from '../styles.js';
import { FormField } from './FormField.jsx';

export function SelectField({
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
  autoComplete,
  placeholder,
  options,
}) {
  return (
    <FormField id={id} label={label} required={required} hint={hint} hintId={hintId} error={error} errorId={errorId}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete={autoComplete}
        className={INPUT_CLASS}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
