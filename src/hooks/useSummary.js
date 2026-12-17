import { buildSummary } from '../lib/summary.js';
import { useFormStore } from '../store/useFormStore.js';

/** Summary sections derived from the store. Shared by the review and success screens. */
export function useSummary() {
  const steps = useFormStore((state) => state.steps);
  const values = useFormStore((state) => state.values);
  return buildSummary(steps, values);
}
