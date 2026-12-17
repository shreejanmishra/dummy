// @vitest-environment node
/**
 * Verifies the design-token palette meets WCAG 2.2 AA contrast.
 * Tokens are parsed straight from src/index.css, so changing a colour there
 * re-runs this check automatically.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(__dirname, '../../src/index.css'), 'utf8');
const tokens = Object.fromEntries([...css.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map((m) => [m[1], m[2]]));

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const TEXT = 4.5; // WCAG 1.4.3 normal text
const NON_TEXT = 3; // WCAG 1.4.11 UI components & graphics

// [foreground, background, minimum ratio, where it is used]
const PAIRS = [
  ['ink', 'surface', TEXT, 'body text on cards'],
  ['ink', 'canvas', TEXT, 'body text on page / table headers'],
  ['ink-muted', 'surface', TEXT, 'hints, placeholders'],
  ['ink-muted', 'canvas', TEXT, 'subtitle, summary labels'],
  ['primary', 'surface', TEXT, 'links, current step label'],
  ['on-primary', 'primary', TEXT, 'primary button'],
  ['on-primary', 'primary-hover', TEXT, 'primary button hover'],
  ['ink', 'primary-soft', TEXT, 'selected radio option'],
  ['danger', 'surface', TEXT, 'inline errors'],
  ['danger', 'danger-soft', TEXT, 'error summary'],
  ['ink', 'danger-soft', TEXT, 'error summary intro'],
  ['success', 'success-soft', TEXT, 'success heading'],
  ['ink', 'success-soft', TEXT, 'success message'],
  ['success', 'surface', TEXT, 'completed step badge'],
  ['on-primary', 'success', NON_TEXT, 'success icon'],
  ['border', 'surface', NON_TEXT, 'input borders'],
  ['focus', 'surface', NON_TEXT, 'focus ring on cards'],
  ['focus', 'canvas', NON_TEXT, 'focus ring on page'],
  ['primary', 'divider', NON_TEXT, 'progress bar fill vs track'],
];

describe('colour contrast (WCAG AA)', () => {
  it('parses the palette from index.css', () => {
    expect(Object.keys(tokens).length).toBeGreaterThan(10);
  });

  it.each(PAIRS)('%s on %s ≥ %d:1 (%s)', (fg, bg, min) => {
    expect(tokens[fg], `missing token ${fg}`).toBeDefined();
    expect(tokens[bg], `missing token ${bg}`).toBeDefined();
    expect(contrast(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(min);
  });
});
