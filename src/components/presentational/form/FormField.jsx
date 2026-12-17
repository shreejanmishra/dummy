import { LABEL_CLASS } from '../styles.js';
import { FieldError } from './FieldError.jsx';
import { FieldHint } from './FieldHint.jsx';
import { RequiredMark } from './RequiredMark.jsx';

/**
 * Label + hint + error wrapper shared by every single-control field
 * (text, email, tel, date, textarea, select).
 */
export function FormField({ id, label, required, hint, hintId, error, errorId, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
        {required && <RequiredMark />}
      </label>
      <FieldHint id={hintId}>{hint}</FieldHint>
      <FieldError id={errorId}>{error}</FieldError>
      {children}
    </div>
  );
}
