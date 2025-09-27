// Supported age groups for soccer
export const SUPPORTED_AGE_GROUPS = ["U6", "U8", "U10", "U12", "U14", "U16", "U18"] as const;

// Age group mapping for soccer
export const AGE_GROUP_MAPPINGS = {
  "U6": { maxAge: 6, minAge: 4 },
  "U8": { maxAge: 8, minAge: 6 },
  "U10": { maxAge: 10, minAge: 8 },
  "U12": { maxAge: 12, minAge: 10 },
  "U14": { maxAge: 14, minAge: 12 },
  "U16": { maxAge: 16, minAge: 14 },
  "U18": { maxAge: 18, minAge: 16 },
} as const;

export type AgeGroupKey = keyof typeof AGE_GROUP_MAPPINGS;

export function getAgeGroupFromAge(age: number): AgeGroupKey | null {
  for (const ageGroup of SUPPORTED_AGE_GROUPS) {
    const range = AGE_GROUP_MAPPINGS[ageGroup];
    if (age >= range.minAge && age <= range.maxAge) {
      return ageGroup;
    }
  }
  return null;
}

export function getSearchableAgeGroups(): string[] {
  return [...SUPPORTED_AGE_GROUPS];
}