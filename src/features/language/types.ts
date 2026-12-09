import { z } from 'zod';

export const languageCodeSchema = z.enum(['en', 'fr', 'ar', 'tzm']);

export type LanguageCode = z.infer<typeof languageCodeSchema>;

export type LanguageOption = {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  direction: 'ltr' | 'rtl';
};
