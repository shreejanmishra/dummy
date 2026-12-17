/**
 * Simulated API call. Replace the body with a real `fetch` when a backend exists;
 * the store only cares that it returns a promise that resolves or rejects.
 */
const SIMULATED_LATENCY_MS = import.meta.env.MODE === 'test' ? 0 : 800;

export function submitForm(values) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: Date.now().toString(36), values }), SIMULATED_LATENCY_MS);
  });
}
