import rawCatalog from './stairs-catalog.json';
import type { StairLayoutResult, StairSpec } from '@calculation/stairs';
import { catalogItemName, t } from '@/i18n';

export interface ProfileSpec {
  id: string;
  name: string;
  sizeMm: number;
  wallMm: number;
  massKgPerM: number;
  stockLengthMm: number;
  pricePerStock: number;
  limits: { maxWidthMm: number; maxHeightMm: number };
}

export interface TreadSpec {
  id: string;
  name: string;
  thicknessMm: number;
  depthMm: number;
  stockLengthsMm: number[];
  pricePerMeter: number;
  maxJoistPitchMm: number;
}

// доска подступенков и обшивки
export interface CladdingSpec {
  id: string;
  name: string;
  thicknessMm: number;
  widthMm: number;
  stockLengthsMm: number[];
  pricePerMeter: number;
}

export interface CatalogSelection {
  profile: ProfileSpec;
  tread: TreadSpec;
  cladding: CladdingSpec;
}

interface CatalogFile {
  profiles: ProfileSpec[];
  treads: TreadSpec[];
  claddings: CladdingSpec[];
}

export const STAIRS_CATALOG = rawCatalog as unknown as CatalogFile;

export const DEFAULT_PROFILE_ID = 'sq-40x40x2';
export const DEFAULT_TREAD_ID = 'cm-305';
export const DEFAULT_CLADDING_ID = 'mpk-11x145';

// мин. просвет перемычки
const MIN_CLEAR_SPAN_MM = 100;
const MAX_POST_PITCH_MM = 600;

function pick<T extends { id: string }>(items: T[], id: string, label: string): T {
  const found = items.find((item) => item.id === id) ?? items[0];
  if (!found) throw new Error(t('error.catalog_empty', { label }));
  return found;
}

export function resolveSelection(ids: { profileId: string; treadId: string; claddingId: string }): CatalogSelection {
  return {
    profile: pick(STAIRS_CATALOG.profiles, ids.profileId, t('error.catalog_profiles')),
    tread: pick(STAIRS_CATALOG.treads, ids.treadId, t('error.catalog_treads')),
    cladding: pick(STAIRS_CATALOG.claddings, ids.claddingId, t('error.catalog_claddings'))
  };
}

export function toStairSpec(s: CatalogSelection): StairSpec {
  return {
    tread: { depthMm: s.tread.depthMm, thicknessMm: s.tread.thicknessMm, maxJoistPitchMm: s.tread.maxJoistPitchMm },
    board: { thicknessMm: s.cladding.thicknessMm, widthMm: s.cladding.widthMm },
    tube: { sizeMm: s.profile.sizeMm }
  };
}

export function checkCatalogSelection(s: CatalogSelection, layout: StairLayoutResult): string[] {
  const warnings: string[] = [];
  const { profile: p, tread } = s;
  const { module: m, totalWidth, totalHeight } = layout;
  const profile = catalogItemName('profile', p.id, p.name);

  if (totalWidth > p.limits.maxWidthMm) {
    warnings.push(t('warn.catalog_width', { width: totalWidth, profile, limit: p.limits.maxWidthMm }));
  }
  if (totalHeight > p.limits.maxHeightMm) {
    warnings.push(t('warn.catalog_height', { height: totalHeight, profile, limit: p.limits.maxHeightMm }));
  }
  if (m.clearSpan < MIN_CLEAR_SPAN_MM) {
    warnings.push(t('warn.catalog_clear_span', { span: m.clearSpan, profile, depth: tread.depthMm }));
  }
  if (m.postPitch > MAX_POST_PITCH_MM) {
    warnings.push(t('warn.catalog_post_pitch', { pitch: m.postPitch, profile }));
  }
  const maxStock = Math.max(...tread.stockLengthsMm);
  const longest = Math.max(...layout.treads.map((t) => t.width));
  if (longest > maxStock) {
    warnings.push(t('warn.catalog_tread_joint', { length: Math.round(longest), stock: maxStock }));
  }
  return warnings;
}
