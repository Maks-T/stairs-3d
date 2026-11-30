import { getLocaleConfig } from '@/i18n';

// буквы сечений ярусов, ГОСТ 2.305 (зависят от локали, см. LOCALE_CONFIG.levelLetters)
export function getLevelSectionLetter(level: number): string {
  return getLocaleConfig().levelLetters[level - 1] ?? String(level);
}

export function getLevelSectionName(level: number): string {
  const letter = getLevelSectionLetter(level);
  return `${letter}-${letter}`;
}

// разрез у стены (А-А / A-A)
export function getFrontSectionLetter(): string {
  return getLocaleConfig().sectionFront;
}

// план стоек (Б-Б / B-B)
export function getPlanSectionLetter(): string {
  return getLocaleConfig().sectionPlan;
}

export function sectionName(letter: string): string {
  return `${letter}-${letter}`;
}
