/**
 * Minimal ambient shims so `nuxi typecheck` can resolve the modules used by
 * vitest.config.ts and tests/*.spec.ts even in environments where the
 * `vitest` package (and its bundled types) or `@types/node` aren't
 * installed. These are intentionally loose (no real type-checking of
 * vitest's API) — they only exist to satisfy module resolution.
 */
declare module 'vitest' {
  export const describe: (name: string, fn: () => void) => void
  export const it: (name: string, fn: () => void | Promise<void>) => void
  export const afterEach: (fn: () => void) => void

  interface ExpectMatchers {
    toBe: (expected: unknown) => void
    toEqual: (expected: unknown) => void
    toContain: (expected: string) => void
    toHaveBeenCalledTimes: (times: number) => void
    toMatchObject: (expected: Record<string, unknown>) => void
    toBeNull: () => void
    toHaveLength: (length: number) => void
  }

  export const expect: (actual: unknown) => ExpectMatchers

  interface Mock {
    (...args: unknown[]): unknown
    mockResolvedValue: (value: unknown) => Mock
    mockRejectedValue: (value: unknown) => Mock
    [key: string]: unknown
  }

  export const vi: {
    fn: (...args: unknown[]) => Mock
    useFakeTimers: () => void
    useRealTimers: () => void
    advanceTimersByTime: (ms: number) => void
    stubGlobal: (name: string, value: unknown) => void
    unstubAllGlobals: () => void
  }
}

declare module 'vitest/config' {
  export function defineConfig(config: Record<string, unknown>): Record<string, unknown>
}

declare module 'node:url' {
  export function fileURLToPath(url: string | URL): string
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module '@vue/test-utils' {
  interface MountOptions {
    props?: Record<string, unknown>
    global?: {
      stubs?: Record<string, unknown>
      directives?: Record<string, unknown>
    }
  }
  interface DOMWrapper {
    attributes: (name: string) => string | undefined
  }
  interface VueWrapper {
    text: () => string
    find: (selector: string) => DOMWrapper
    findAll: (selector: string) => DOMWrapper[]
  }
  export function mount<T>(component: T, options?: MountOptions): VueWrapper
  export function flushPromises(): Promise<void>
}

