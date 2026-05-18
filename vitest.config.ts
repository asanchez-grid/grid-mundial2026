/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';
import type { UserConfig } from 'vite';

const vitestUserConfig = {
  test: {
    globals: true,
    environment: 'happy-dom',
    include: ['tests/unit/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'dist/', '.astro/', 'tests/'],
    },
  },
} satisfies UserConfig;

export default getViteConfig(
  vitestUserConfig as Parameters<typeof getViteConfig>[0],
);
