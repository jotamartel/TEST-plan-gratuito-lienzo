/// <reference types="vite/client" />

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void
  passThroughOnException(): void
}

/** Worker bindings (Oxygen / MiniOxygen). */
interface Env {
  PUBLIC_STORE_DOMAIN?: string
  PUBLIC_STOREFRONT_API_TOKEN?: string
  PRIVATE_STOREFRONT_API_TOKEN?: string
  /** Namespace of Lienzo's metafields in the store (defaults to "lienzo"). */
  LIENZO_SHOPIFY_NAMESPACE?: string
  /**
   * Set to "1" on the merchant's Oxygen env to suppress the `x-lienzo-unknown-sections` /
   * `-blocks` response headers (the editor chip + log stay on).
   */
  LIENZO_HIDE_OUTDATED_HEADERS?: string
}

declare module 'virtual:react-router/server-build' {
  import type { ServerBuild } from 'react-router'
  const build: ServerBuild
  export = build
}
