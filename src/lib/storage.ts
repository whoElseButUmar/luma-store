export function readStorageValue(key: string): unknown {
  if (typeof window === 'undefined') {
    return undefined;
  }

  const storedValue = window.localStorage.getItem(key);

  if (storedValue === null) {
    return undefined;
  }

  try {
    return JSON.parse(storedValue);
  } catch {
    return undefined;
  }
}

export function writeStorageValue(key: string, value: unknown): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}
