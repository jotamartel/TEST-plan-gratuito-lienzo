import { baseSections } from '@lienzo/core/sections/base'

/**
 * This storefront's section catalog: the sections @lienzo/core ships, plus any you add in this
 * repo. Define a new section under `lienzo/sections/` and append it here; the editor, the agent and
 * the storefront all read the catalog from this list.
 */
export const sections = [...baseSections] as const
