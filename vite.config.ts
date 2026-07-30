/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: path.resolve(dirname, 'tsconfig.app.json'),
      include: ['src'],
      exclude: [
        'src/**/*.test.*',
        'src/**/*.stories.*',
        'src/main.tsx',
        'src/App.tsx',
        'src/App.css',
      ],
      rollupTypes: false,
      outDir: path.resolve(dirname, 'dist'),
    }),
  ],
  build: {
    lib: {
      entry: path.resolve(dirname, 'src/index.ts'),
      name: 'LuminaComponents',
      formats: ['es', 'cjs'],
      fileName: (format) => format === 'es' ? 'index.js' : 'index.cjs',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'class-variance-authority'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
          'class-variance-authority': 'cva',
        },
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook')
          })
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }]
          }
        }
      },
      {
        extends: true,
        test: {
          name: 'components',
          include: ['src/**/*.test.@(js|jsx|ts|tsx)'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }]
          },
          coverage: {
            provider: 'v8',
            include: ['src/**/*.tsx', 'src/**/*.ts'],
            exclude: [
              'src/**/*.test.*',
              'src/**/*.stories.*',
              'src/**/index.ts',
              'src/main.tsx',
              'src/App.tsx'
            ],
            thresholds: {
              lines: 80,
              functions: 80,
              branches: 80,
              statements: 80,
            }
          }
        }
      }
    ]
  }
});