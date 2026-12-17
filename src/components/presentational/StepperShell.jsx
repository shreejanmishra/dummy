import { Button } from './Button.jsx';
import { AlertIcon } from './Icons.jsx';

/**
 * Stepper form frame: native `<form>`, step header, validation error summary,
 * active step slot, and Previous / Next / Submit navigation bar.
 */
export function StepperShell({
  onSubmit,
  progress,
  headingRef,
  counter,
  title,
  description,
  errorSummaryRef,
  errors,
  showPrevious,
  onPrevious,
  primaryLabel,
  children,
}) {
  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="step-heading" className="flex flex-col gap-8">
      {progress}

      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-1">
          <p aria-hidden="true" className="text-sm font-semibold tracking-wide text-primary uppercase">
            {counter}
          </p>
          <h2 ref={headingRef} id="step-heading" tabIndex={-1} className="text-xl font-bold text-ink sm:text-2xl">
            <span className="sr-only">{counter}: </span>
            {title}
          </h2>
          {description && <p className="text-ink-muted">{description}</p>}
        </header>

        {errors.length > 0 && (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            aria-labelledby="error-summary-title"
            className="rounded-lg border-2 border-danger bg-danger-soft p-4 focus-ring"
          >
            <h3 id="error-summary-title" className="flex items-center gap-2 text-lg font-bold text-danger">
              <AlertIcon className="size-5 shrink-0" />
              There is a problem
            </h3>
            <p className="mt-1 text-ink">Fix the following before continuing:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              {errors.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={item.onSelect}
                    className="font-semibold text-danger underline underline-offset-4 focus-ring"
                  >
                    {item.message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {children}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-divider pt-6">
        <div>
          {showPrevious && (
            <Button variant="secondary" onClick={onPrevious}>
              Previous
            </Button>
          )}
        </div>
        <Button type="submit">{primaryLabel}</Button>
      </div>
    </form>
  );
}
