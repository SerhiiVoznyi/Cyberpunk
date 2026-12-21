/**
 * Promises cached by key, so React's `use()` sees the same promise on every render. Least recently
 * used entries are evicted past `limit`, but never while in flight: a suspended component must find
 * its promise again. A rejected promise is dropped, so the next read retries.
 */
export class PromiseCache {
  private readonly entries = new Map<string, Promise<unknown>>()
  private readonly values = new Map<string, unknown>()
  private readonly inFlight = new Set<string>()

  constructor(private readonly limit: number) {}

  get<T>(key: string, factory: () => Promise<T>): Promise<T> {
    const hit = this.entries.get(key)
    if (hit) {
      this.entries.delete(key)
      this.entries.set(key, hit)
      return hit as Promise<T>
    }
    this.inFlight.add(key)
    const request = factory().then(
      (value) => {
        this.inFlight.delete(key)
        this.values.set(key, value)
        return value
      },
      (error: unknown) => {
        this.inFlight.delete(key)
        if (this.entries.get(key) === request) this.entries.delete(key)
        throw error
      },
    )
    this.entries.set(key, request)
    this.evict()
    return request
  }

  /** The resolved value for `key`, or `undefined` while it is missing or still loading. */
  peek<T>(key: string): T | undefined {
    return this.values.get(key) as T | undefined
  }

  private evict() {
    for (const key of this.entries.keys()) {
      if (this.entries.size <= this.limit) return
      if (this.inFlight.has(key)) continue
      this.entries.delete(key)
      this.values.delete(key)
    }
  }
}
