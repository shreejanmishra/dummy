import { useEffect, useRef } from 'react';

const NOT_YET = Symbol('not-yet-focused');

/**
 * Returns a ref that receives keyboard focus whenever `trigger` changes.
 * Shared by the step heading, the error summary and the success heading.
 *
 * @param {unknown} trigger           value whose change should move focus
 * @param {{ skipInitial?: boolean, enabled?: boolean }} [options]
 *   skipInitial — don't steal focus on first render (e.g. initial page load)
 *   enabled     — temporarily suppress focusing
 */
export function useFocusOnChange(trigger, { skipInitial = false, enabled = true } = {}) {
  const ref = useRef(null);
  const lastTrigger = useRef(skipInitial ? trigger : NOT_YET);

  useEffect(() => {
    if (!enabled || Object.is(lastTrigger.current, trigger)) return;
    lastTrigger.current = trigger;
    ref.current?.focus();
  }, [trigger, enabled]);

  return ref;
}
