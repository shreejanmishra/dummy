import { LABELS } from '../../../config/labels.js';
import { AlertIcon } from '../icons/AlertIcon.jsx';

/** Error text is conveyed by words + icon + border, never by colour alone. */
export function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm font-semibold text-danger">
      <AlertIcon className="mt-0.5 size-4 shrink-0" />
      <span>
        <span className="sr-only">{LABELS.errorPrefix} </span>
        {children}
      </span>
    </p>
  );
}
