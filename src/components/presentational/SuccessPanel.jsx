import { Button } from './Button.jsx';
import { CheckIcon } from './Icons.jsx';

/** Confirmation screen shown after submitting the form. */
export function SuccessPanel({ headingRef, onReset, children }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-lg bg-success-soft p-6 text-center">
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-success text-on-primary">
          <CheckIcon className="size-7" />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-success">
          Registration complete
        </h2>
        <p className="text-ink">Thank you! Your details have been submitted successfully.</p>
      </div>
      {children}
      <div>
        <Button onClick={onReset}>Start a new registration</Button>
      </div>
    </div>
  );
}
