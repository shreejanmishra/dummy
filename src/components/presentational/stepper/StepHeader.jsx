/** Step heading. Focused programmatically on step change so screen readers announce it. */
export function StepHeader({ headingRef, headingId, counter, title, accessibleTitle, description }) {
  return (
    <header className="flex flex-col gap-1">
      <p aria-hidden="true" className="text-sm font-semibold tracking-wide text-primary uppercase">
        {counter}
      </p>
      <h2
        ref={headingRef}
        id={headingId}
        tabIndex={-1}
        aria-label={accessibleTitle}
        className="text-xl font-bold text-ink sm:text-2xl"
      >
        <span className="sr-only">{counter}: </span>
        {title}
      </h2>
      {description && <p className="text-ink-muted">{description}</p>}
    </header>
  );
}
