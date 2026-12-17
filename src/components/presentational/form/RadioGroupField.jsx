import { CHOICE_INPUT_CLASS, LABEL_CLASS } from '../styles.js';
import { FieldError } from './FieldError.jsx';
import { FieldHint } from './FieldHint.jsx';
import { RequiredMark } from './RequiredMark.jsx';

/** A native radio group inside a fieldset/legend; arrow keys move between options. */
export function RadioGroupField({
  name,
  label,
  hint,
  hintId,
  error,
  errorId,
  onChange,
  onBlur,
  required,
  invalid,
  describedBy,
  options,
}) {
  return (
    <fieldset aria-describedby={describedBy} className="flex flex-col gap-1.5">
      <legend className={`${LABEL_CLASS} mb-1.5`}>
        {label}
        {required && <RequiredMark />}
      </legend>
      <FieldHint id={hintId}>{hint}</FieldHint>
      <FieldError id={errorId}>{error}</FieldError>
      <div className="flex flex-col gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            htmlFor={option.id}
            className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-border bg-surface px-3 py-2.5 text-ink has-checked:border-2 has-checked:border-primary has-checked:bg-primary-soft"
          >
            <input
              id={option.id}
              type="radio"
              name={name}
              value={option.value}
              checked={option.checked}
              onChange={onChange}
              onBlur={onBlur}
              required={required}
              aria-invalid={invalid}
              className={CHOICE_INPUT_CLASS}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
