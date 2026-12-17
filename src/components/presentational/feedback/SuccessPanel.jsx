import { CheckIcon } from '../icons/CheckIcon.jsx';
import { Button } from '../ui/Button.jsx';

/** Confirmation screen shown after a successful submission. */
export function SuccessPanel({ headingRef, title, message, referenceLabel, reference, actionLabel, onAction, children }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-lg bg-success-soft p-6 text-center">
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-success text-on-primary">
          <CheckIcon className="size-7" />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-success">
          {title}
        </h2>
        <p className="text-ink">{message}</p>
        {reference && (
          <p className="text-ink">
            {referenceLabel} <strong className="font-mono">{reference}</strong>
          </p>
        )}
      </div>
      {children}
      <div>
        <Button onClick={onAction}>{actionLabel}</Button>
      </div>
    </div>
  );
}
