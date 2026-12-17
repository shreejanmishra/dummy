import { INPUT_CLASS } from '../styles.js';
import { FormField } from './FormField.jsx';

/** Renders text, email, tel and date inputs — the `type` prop decides which. */
export function TextField({
  id,
  name,
  type,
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
  inputMode,
  placeholder,
}) {
  return (
    <FormField id={id} label={label} required={required} hint={hint} hintId={hintId} error={error} errorId={errorId}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        className={INPUT_CLASS}
      />
    </FormField>
  );
}
