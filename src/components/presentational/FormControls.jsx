import { FieldError, FieldHint, FormField, LABEL_CLASS, RequiredMark } from './FormField.jsx';

const INPUT_CLASS =
  'block w-full min-h-11 rounded-md border border-border bg-surface px-3 py-2 text-ink ' +
  'placeholder:text-ink-muted focus-ring aria-invalid:border-2 aria-invalid:border-danger';

const CHOICE_INPUT_CLASS =
  'mt-0.5 size-5 shrink-0 cursor-pointer accent-primary focus-ring aria-invalid:outline-2 aria-invalid:outline-danger';

export function TextField({ wrapperProps, inputProps, type, value, autoComplete, inputMode, placeholder }) {
  return (
    <FormField {...wrapperProps}>
      <input
        {...inputProps}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        className={INPUT_CLASS}
      />
    </FormField>
  );
}

export function TextAreaField({ wrapperProps, inputProps, value, placeholder }) {
  return (
    <FormField {...wrapperProps}>
      <textarea
        {...inputProps}
        rows={4}
        value={value}
        placeholder={placeholder}
        className={`${INPUT_CLASS} resize-y`}
      />
    </FormField>
  );
}

export function SelectField({ wrapperProps, inputProps, value, autoComplete, placeholder, options }) {
  return (
    <FormField {...wrapperProps}>
      <select {...inputProps} value={value} autoComplete={autoComplete} className={INPUT_CLASS}>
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

export function RadioGroupField({ wrapperProps, inputProps, options }) {
  const { label, required, hint, hintId, error, errorId } = wrapperProps;
  const { name, onChange, onBlur, 'aria-invalid': invalid, 'aria-describedby': describedBy } = inputProps;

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

export function CheckboxField({ wrapperProps, inputProps, value }) {
  const { label, required, hint, hintId, error, errorId } = wrapperProps;

  return (
    <div className="flex flex-col gap-1.5">
      <FieldError id={errorId}>{error}</FieldError>
      <label htmlFor={inputProps.id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2 font-semibold text-ink">
        <input {...inputProps} type="checkbox" checked={value} className={CHOICE_INPUT_CLASS} />
        <span>
          {label}
          {required && <RequiredMark />}
        </span>
      </label>
      <FieldHint id={hintId}>{hint}</FieldHint>
    </div>
  );
}
