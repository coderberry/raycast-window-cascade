import { getPreferenceValues } from "@raycast/api";

export type Prefs = {
  cascadeOffset: number;
  startX: number;
  startY: number;
  rightMargin: number;
  bottomMargin: number;
  minWidth: number;
  minHeight: number;
};

type RawPrefs = {
  cascadeOffset: string;
  startX: string;
  startY: string;
  rightMargin: string;
  bottomMargin: string;
  minWidth: string;
  minHeight: string;
};

const DEFAULTS: Prefs = {
  cascadeOffset: 36,
  startX: 40,
  startY: 60,
  rightMargin: 20,
  bottomMargin: 40,
  minWidth: 600,
  minHeight: 400,
};

function toNonNegativeInt(raw: string, fallback: number, min = 0): number {
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed < min) return fallback;
  return parsed;
}

export function getPrefs(): Prefs {
  const raw = getPreferenceValues<RawPrefs>();
  return {
    cascadeOffset: toNonNegativeInt(raw.cascadeOffset, DEFAULTS.cascadeOffset),
    startX: toNonNegativeInt(raw.startX, DEFAULTS.startX),
    startY: toNonNegativeInt(raw.startY, DEFAULTS.startY),
    rightMargin: toNonNegativeInt(raw.rightMargin, DEFAULTS.rightMargin),
    bottomMargin: toNonNegativeInt(raw.bottomMargin, DEFAULTS.bottomMargin),
    minWidth: toNonNegativeInt(raw.minWidth, DEFAULTS.minWidth, 100),
    minHeight: toNonNegativeInt(raw.minHeight, DEFAULTS.minHeight, 100),
  };
}
