import { languageCodeSchema, type LanguageCode } from './types';
import { readStorageValue, writeStorageValue } from '@/lib/storage';

export const languageStorageKey = 'luma-language';

export function readStoredLanguage(): LanguageCode {
  const storedValue = readStorageValue(languageStorageKey);
  const parsedValue = languageCodeSchema.safeParse(storedValue);

  if (!parsedValue.success) {
    return 'en';
  }

  return parsedValue.data;
}

export function writeStoredLanguage(language: LanguageCode): void {
  writeStorageValue(languageStorageKey, language);
}
