import { z } from 'zod';
import { readStorageValue, writeStorageValue } from '@/lib/storage';

export const themeStorageKey = 'luma-theme';

export const themeModeSchema = z.enum(['light', 'dark', 'system']);

export type ThemeMode = z.infer<typeof themeModeSchema>;

export function readThemeMode(): ThemeMode {
  const storedValue = readStorageValue(themeStorageKey);
  const parsedValue = themeModeSchema.safeParse(storedValue);

  if (!parsedValue.success) {
    return 'system';
  }

  return parsedValue.data;
}

export function writeThemeMode(mode: ThemeMode): void {
  writeStorageValue(themeStorageKey, mode);
}
