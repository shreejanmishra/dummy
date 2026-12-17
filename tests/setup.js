import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { STEPS } from '../src/config/steps.js';
import { useFormStore } from '../src/store/useFormStore.js';

afterEach(async () => {
  if (typeof document !== 'undefined') {
    const { cleanup } = await import('@testing-library/react');
    cleanup();
  }
  useFormStore.setState({ steps: STEPS });
  useFormStore.getState().reset();
});
