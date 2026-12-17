import { Button } from '../ui/Button.jsx';

/**
 * One block of answers on the review screen (also reused, read-only, on the success screen).
 * Pass `onEdit` to show a "Change" button.
 */
export function SummarySection({ headingId, title, items, editLabel, editAriaLabel, onEdit }) {
  return (
    <section aria-labelledby={headingId} className="rounded-lg border border-divider">
      <div className="flex items-center justify-between gap-3 border-b border-divider bg-canvas px-4 py-2">
        <h3 id={headingId} className="font-bold text-ink">
          {title}
        </h3>
        {onEdit && (
          <Button variant="link" onClick={onEdit} aria-label={editAriaLabel}>
            {editLabel}
          </Button>
        )}
      </div>
      <dl className="divide-y divide-divider">
        {items.map((item) => (
          <div key={item.name} className="grid gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
            <dt className="font-medium text-ink-muted">{item.label}</dt>
            <dd className="break-words whitespace-pre-line text-ink sm:col-span-2">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
