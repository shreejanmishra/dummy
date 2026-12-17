import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Shim zlib.createZstdDecompress on Node <22.15 so jsdom/undici loads cleanly in Vitest workers.
const ZSTD_SHIM =
  "data:text/javascript,import z from 'node:zlib';import {syncBuiltinESMExports} from 'node:module';z.createZstdDecompress??=()=>{};syncBuiltinESMExports();";

export default defineConfig({
  plugins: [
    react(),
    babel({
      include: /[\/\\]src[\/\\](?:App\.jsx|(?:components|hooks)[\/\\].*\.[jt]sx?)$/,
      presets: [reactCompilerPreset()],
    }),
    tailwindcss(),
  ],
  build: {
    target: ['safari16.4', 'ios16.4', 'chrome111', 'edge111', 'firefox128'],
  },
  test: {
    environment: 'jsdom',
    pool: 'forks',
    execArgv: ['--import', ZSTD_SHIM],
    globals: true,
    setupFiles: ['./tests/setup.js'],
    include: ['tests/**/*.test.{js,jsx}'],
    testTimeout: 15000,
    css: false,
  },
});
