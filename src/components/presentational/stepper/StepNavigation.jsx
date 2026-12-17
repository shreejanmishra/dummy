import { Button } from '../ui/Button.jsx';

/** Previous / primary action bar. The primary button submits the surrounding <form>. */
export function StepNavigation({ showPrevious, previousLabel, onPrevious, primaryLabel, isBusy }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-divider pt-6">
      <div>
        {showPrevious && (
          <Button variant="secondary" onClick={onPrevious} disabled={isBusy}>
            {previousLabel}
          </Button>
        )}
      </div>
      <Button type="submit" disabled={isBusy} aria-busy={isBusy}>
        {primaryLabel}
      </Button>
    </div>
  );
}
