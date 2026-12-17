import { CheckIcon } from './Icons.jsx';

/**
 * Displays overall step progress (`progressbar`) and clickable step navigation pills.
 * Purely presentational: receives pre-computed step statuses and percentages via props.
 */
export function StepProgress({ counter, progressPercent, progressValueText, steps }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between text-sm">
          <span id="progress-label" className="font-semibold text-ink">
            Progress: {counter}
          </span>
          <span aria-hidden="true" className="text-ink-muted">
            {progressPercent}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-labelledby="progress-label"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-valuetext={progressValueText}
          className="h-2 w-full overflow-hidden rounded-full bg-divider forced-colors:border forced-colors:border-[CanvasText]"
        >
          <div
            className="h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-300 forced-colors:bg-[Highlight]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <nav aria-label="Form steps" className="-mx-1 overflow-x-auto px-1 pb-1">
        <ol className="flex gap-2">
          {steps.map((item) => (
            <li key={item.id} className="min-w-[4.5rem] flex-1">
              <button
                type="button"
                data-status={item.status}
                onClick={item.onSelect}
                disabled={item.disabled}
                aria-current={item.ariaCurrent}
                className="group flex min-h-11 w-full flex-col items-center gap-1.5 rounded-md px-1 py-2 text-center focus-ring disabled:cursor-not-allowed sm:flex-row sm:text-left enabled:hover:bg-canvas"
              >
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-border bg-surface text-sm font-bold text-ink group-data-[status=current]:border-primary group-data-[status=current]:bg-primary group-data-[status=current]:text-on-primary group-data-[status=complete]:border-success group-data-[status=complete]:bg-success-soft group-data-[status=complete]:text-success group-data-[status=locked]:border-divider group-data-[status=locked]:text-ink-muted"
                >
                  <span className="group-data-[status=complete]:hidden">{item.number}</span>
                  <CheckIcon className="hidden size-4 group-data-[status=complete]:block" />
                </span>
                <span className="text-xs font-medium break-words text-ink group-data-[status=current]:font-bold group-data-[status=current]:text-primary group-data-[status=locked]:text-ink-muted sm:text-sm">
                  {item.title}
                  <span className="sr-only">, {item.statusLabel}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
