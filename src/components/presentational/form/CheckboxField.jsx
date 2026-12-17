import { CHOICE_INPUT_CLASS } from '../styles.js';
import { FieldError } from './FieldError.jsx';
import { FieldHint } from './FieldHint.jsx';
import { RequiredMark } from './RequiredMark.jsx';

/** Single checkbox. `value` is a boolean. */
export function CheckboxField({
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
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <FieldError id={errorId}>{error}</FieldError>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2 font-semibold text-ink">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={CHOICE_INPUT_CLASS}
        />
        <span>
          {label}
          {required && <RequiredMark />}
        </span>
      </label>
      <FieldHint id={hintId}>{hint}</FieldHint>
    </div>
  );
}
