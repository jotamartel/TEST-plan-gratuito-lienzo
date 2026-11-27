import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { lienzoVite } from '@lienzo/core/vite'
import { reactRouter } from '@react-router/dev/vite'
import { oxygen } from '@shopify/mini-oxygen/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import babel from 'vite-plugin-babel'

const here = path.dirname(fileURLToPath(import.meta.url))
/**
 * Storefront-only template: the storefront lives at the repo root, so `lienzoRoot` is the same
 * folder (no '..'). `lienzoVite` resolves `@lienzo/app/*` to the local `lienzo/` folder here.
 */
const lienzoRoot = here

/**
 * Keep browser-only dependencies out of the Oxygen Worker bundle. A library that only runs inside
 * a `useEffect` (behind a dynamic import) belongs here so its body never reaches
 * `build/server/index.js`. Extend it as the store adds client-only sections.
 *
 *   const workerExternals = (source: string) => {
 *     if (!source) return false
 *     if (source === 'three' || source.startsWith('three/')) return true
 *     return /\/client\/my-heavy-section(\.|$)/.test(source)
 *   }
 */

export default defineConfig(({ isPreview }) => {
  return {
    plugins: [
      ...lienzoVite({
        root: lienzoRoot,
        envDir: here,
        babel,
        // Zero-config deploy: the Worker derives country and language from the shop's primary
        // market at runtime when `LIENZO_COUNTRY` / `LIENZO_LANGUAGE` are not set. See
        // `packages/core/worker/i18n-fallback.ts` in @lienzo/core.
        requireI18n: false,
      }),
      tailwindcss(),
      oxygen({ previewEntry: './build/server/index.js' }),
      reactRouter(),
    ],
    resolve: {
      alias: { '~': path.join(here, 'app') },
    },
    build: {
      assetsInlineLimit: 0,
      ...(isPreview ? { outDir: 'build/client' } : {}),
    },
  }
})
