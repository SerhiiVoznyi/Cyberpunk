/**
 * Web Storage that never throws: private modes, disabled storage and full quotas read as empty and
 * drop writes, so a preference can never break the page.
 */
export class SafeStorage {
  constructor(private readonly area: () => Storage) {}

  /** Whether the storage can be read at all; blocked storage throws on access. */
  available(): boolean {
    try {
      return this.area().length >= 0
    } catch {
      return false
    }
  }

  get(key: string): string | null {
    try {
      return this.area().getItem(key)
    } catch {
      return null
    }
  }

  set(key: string, value: string) {
    try {
      this.area().setItem(key, value)
    } catch {
      // Storage is optional.
    }
  }

  remove(key: string) {
    try {
      this.area().removeItem(key)
    } catch {
      // Storage is optional.
    }
  }

  /** The parsed value, or null when it is missing or not valid JSON. */
  getJSON(key: string): unknown {
    const raw = this.get(key)
    if (raw === null) return null
    try {
      return JSON.parse(raw) as unknown
    } catch {
      return null
    }
  }

  setJSON(key: string, value: unknown) {
    this.set(key, JSON.stringify(value))
  }
}

export const local = new SafeStorage(() => window.localStorage)
export const session = new SafeStorage(() => window.sessionStorage)
