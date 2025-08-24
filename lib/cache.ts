// lib/cache.ts
// Lightweight key-value cache with web/local fallback

let memory = new Map<string, string>();

function getStorage(): {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
} {
  // Web: attempt localStorage; fallback to memory if unavailable
  try {
    const ls = (globalThis as any).localStorage as Storage | undefined;
    if (ls) {
      return {
        getItem: async (k) => ls.getItem(k),
        setItem: async (k, v) => void ls.setItem(k, v),
        removeItem: async (k) => void ls.removeItem(k),
      };
    }
  } catch {}
  // Fallback in-memory (reset on app reload)
  return {
    getItem: async (k) => memory.get(k) ?? null,
    setItem: async (k, v) => void memory.set(k, v),
    removeItem: async (k) => void memory.delete(k),
  };
}

const store = getStorage();

export async function getJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await store.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setJSON<T>(key: string, val: T): Promise<void> {
  try {
    await store.setItem(key, JSON.stringify(val));
  } catch {
    // ignore
  }
}

export async function remove(key: string): Promise<void> {
  try {
    await store.removeItem(key);
  } catch {
    // ignore
  }
}
