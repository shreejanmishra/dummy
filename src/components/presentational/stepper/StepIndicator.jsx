import { CheckIcon } from '../icons/CheckIcon.jsx';

/**
 * Clickable list of steps. All state styling is driven by `data-status`
 * (current | complete | available | locked) via Tailwind group-data variants.
 *
 * @param {{ label:string, items:{ id:string, number:number, title:string, status:string,
 *   statusLabel:string, disabled:boolean, ariaCurrent?:string, onSelect:() => void }[] }} props
 */
export function StepIndicator({ label, items }) {
  return (
    <nav aria-label={label} className="-mx-1 overflow-x-auto px-1 pb-1">
      <ol className="flex gap-2">
        {items.map((item) => (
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
  );
}
