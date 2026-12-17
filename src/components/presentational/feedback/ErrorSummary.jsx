import { AlertIcon } from '../icons/AlertIcon.jsx';

/**
 * GOV.UK-style error summary. Receives focus when a step fails validation;
 * each entry links to (and focuses) the offending field.
 *
 * @param {{ summaryRef:object, titleId:string, title:string, intro:string,
 *   items:{ name:string, message:string, href:string, onSelect:(event) => void }[] }} props
 */
export function ErrorSummary({ summaryRef, titleId, title, intro, items }) {
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      className="rounded-lg border-2 border-danger bg-danger-soft p-4 focus-ring"
    >
      <h3 id={titleId} className="flex items-center gap-2 text-lg font-bold text-danger">
        <AlertIcon className="size-5 shrink-0" />
        {title}
      </h3>
      <p className="mt-1 text-ink">{intro}</p>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        {items.map((item) => (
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
  );
}
