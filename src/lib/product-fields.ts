export const strainTypes = {
  NONE: "Not applicable",
  INDICA: "Indica",
  SATIVA: "Sativa",
  HYBRID: "Hybrid",
} as const;

export type StrainType = keyof typeof strainTypes;

export const isStrainType = (value: string): value is StrainType => Object.hasOwn(strainTypes, value);

/** Splits "relaxed; happy" into a clean list without repeats. */
export function parseList(text: string) {
  const values = text.split(/[;,]/).map((v) => v.trim().slice(0, 40)).filter(Boolean);
  return [...new Set(values)].slice(0, 12);
}

export const imageFileName = /^[a-z0-9][a-z0-9 ._()-]{0,100}\.(jpe?g|png|webp)$/;
