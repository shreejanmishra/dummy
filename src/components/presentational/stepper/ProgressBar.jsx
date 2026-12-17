export function ProgressBar({ labelId, label, value, valueText }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span id={labelId} className="font-semibold text-ink">
          {label}
        </span>
        <span aria-hidden="true" className="text-ink-muted">
          {value}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={valueText}
        className="h-2 w-full overflow-hidden rounded-full bg-divider forced-colors:border forced-colors:border-[CanvasText]"
      >
        <div
          className="h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-300 forced-colors:bg-[Highlight]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
