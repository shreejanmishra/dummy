import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    // React Compiler (automatic memoisation) via the official Babel plugin, scoped to React components & hooks.
    babel({
      include: /[\/\\]src[\/\\](?:App\.jsx|(?:components|hooks)[\/\\].*\.[jt]sx?)$/,
      presets: [reactCompilerPreset()],
    }),
    tailwindcss(),
  ],
  build: {
    // Matches Tailwind v4's own browser baseline (Safari/iOS 16.4+, Chrome/Android 111+, Firefox 128+).
    target: ['safari16.4', 'ios16.4', 'chrome111', 'edge111', 'firefox128'],
  },
  test: {
    environment: 'jsdom',
    pool: 'vmThreads',
    globals: true,
    setupFiles: ['./tests/setup.js'],
    include: ['tests/**/*.test.{js,jsx}'],
    testTimeout: 15000,
    css: false,
  },
});
