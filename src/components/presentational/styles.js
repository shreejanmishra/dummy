/**
 * Shared Tailwind class strings for presentational components.
 * State styling relies on attribute variants (aria-invalid, data-status, disabled)
 * so components never need conditional class logic.
 */

export const INPUT_CLASS =
  'block w-full min-h-11 rounded-md border border-border bg-surface px-3 py-2 text-ink ' +
  'placeholder:text-ink-muted focus-ring aria-invalid:border-2 aria-invalid:border-danger';

export const CHOICE_INPUT_CLASS =
  'mt-0.5 size-5 shrink-0 cursor-pointer accent-primary focus-ring aria-invalid:outline-2 aria-invalid:outline-danger';

export const LABEL_CLASS = 'font-semibold text-ink';

export const CARD_CLASS = 'rounded-xl border border-divider bg-surface shadow-sm';
