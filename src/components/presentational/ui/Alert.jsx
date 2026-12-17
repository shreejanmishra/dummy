import { AlertIcon } from '../icons/AlertIcon.jsx';

/** Assertive message for submit failures. */
export function Alert({ title, children }) {
  return (
    <div role="alert" className="flex gap-3 rounded-lg border-2 border-danger bg-danger-soft p-4 text-ink">
      <AlertIcon className="mt-0.5 size-5 shrink-0 text-danger" />
      <div>
        <p className="font-bold text-danger">{title}</p>
        <p>{children}</p>
      </div>
    </div>
  );
}
