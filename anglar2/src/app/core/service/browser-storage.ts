// SSR-safe localStorage access: returns null / no-ops during server rendering.
export function storageGet(key: string): string | null {
  return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
}

export function storageSet(key: string, value: string): void {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(key, value);
  }
}

export function storageRemove(key: string): void {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(key);
  }
}
