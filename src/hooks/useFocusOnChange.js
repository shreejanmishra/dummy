import { useEffect, useRef } from 'react';

const NOT_YET = Symbol('not-yet-focused');

/**
 * Moves keyboard focus to the returned element ref whenever `trigger` changes.
 * Shared across step headings, the error summary, and the confirmation heading.
 */
export function useFocusOnChange(trigger, { skipInitial = false, enabled = true } = {}) {
  const ref = useRef(null);
  const lastTrigger = useRef(skipInitial ? trigger : NOT_YET);

  useEffect(() => {
    if (!enabled) {
      if (!skipInitial) lastTrigger.current = NOT_YET;
      return;
    }
    if (Object.is(lastTrigger.current, trigger)) return;
    lastTrigger.current = trigger;
    ref.current?.focus();
  }, [trigger, enabled, skipInitial]);

  return ref;
}
