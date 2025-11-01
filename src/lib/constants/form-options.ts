// Shared form options used across dialogs

export const SPORTS = ["Soccer", "Fitness"] as const;

export const SKILL_LEVELS = [
  "Beginner",
  "Intermediate",
  "Advanced",
  "All Levels"
] as const;

export const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "coed", label: "Coed" },
  { value: "both", label: "Both" },
  { value: "other", label: "Other" }
] as const;

export const AGE_GROUPS = [
  "U6", "U8", "U10", "U12", "U14", "U16", "U18", "Adult"
] as const;

export const TRAINING_TYPES = [
  { value: "individual", label: "Individual" },
  { value: "group", label: "Group" },
  { value: "both", label: "Both" }
] as const;

export const TEAM_TYPES = [
  { value: "club", label: "Club" },
  { value: "recreational", label: "Recreational" },
  { value: "competitive", label: "Competitive" },
  { value: "travel", label: "Travel" }
] as const;

export const TRAINER_TYPES = [
  "Soccer",
  "Fitness"
] as const;

export const TOURNAMENT_FORMATS = [
  { value: "Single Elimination", label: "Single Elimination" },
  { value: "Double Elimination", label: "Double Elimination" },
  { value: "Round Robin", label: "Round Robin" },
  { value: "Bracket", label: "Bracket" }
] as const;

export const FIELD_TYPES = [
  { value: "turf", label: "Turf" },
  { value: "grass", label: "Grass" },
  { value: "both", label: "Both" }
] as const;

export const SEASON_TYPES = [
  { value: "full_season", label: "Full Season" },
  { value: "select_team", label: "Select Team" }
] as const;
