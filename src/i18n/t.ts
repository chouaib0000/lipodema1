// French copy for server components. Do not import this from a 'use client' file: it would
// send the whole translations file to the browser (pass the strings as props instead).
import { translations } from '../translations';

export const t = (key: keyof typeof translations.fr): string => translations.fr[key];
