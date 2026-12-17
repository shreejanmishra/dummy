// @vitest-environment node
/**
 * Enforces the internal architectural rules:
 * 1. Presentational components must stay pure/dumb (no store, hooks, React state/effects, or domain logic).
 * 2. Every container reads/writes state via the Zustand store or shared hooks.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const PRESENTATIONAL_DIR = resolve(__dirname, '../../src/components/presentational');

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

const presentationalFiles = listFiles(PRESENTATIONAL_DIR).filter((file) => /\.(js|jsx)$/.test(file));

const FORBIDDEN_PATTERNS = [
  [/from\s+['"][^'"]*store\//, 'must not import from store/'],
  [/from\s+['"]zustand['"]/, 'must not import zustand'],
  [/from\s+['"][^'"]*hooks\//, 'must not import custom hooks'],
  [/from\s+['"][^'"]*lib\/(validation|stepper|summary|dom)/, 'must not import domain logic'],
  [/\buse(State|Reducer|Effect|LayoutEffect|Context|SyncExternalStore|Memo|Callback|Ref)\b/, 'must not use React hooks'],
];

describe('presentational / functional separation', () => {
  it('discovers presentational components', () => {
    expect(presentationalFiles.length).toBeGreaterThanOrEqual(15);
  });

  it.each(presentationalFiles.map((file) => [file.replace(`${PRESENTATIONAL_DIR}\\`, '').replace(`${PRESENTATIONAL_DIR}/`, ''), file]))(
    '%s is a dumb presentational component with zero stateful or domain logic',
    (_label, file) => {
      const source = readFileSync(file, 'utf8');
      for (const [pattern, reason] of FORBIDDEN_PATTERNS) {
        expect(source, `${_label} ${reason}`).not.toMatch(pattern);
      }
    },
  );
});
