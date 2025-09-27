import { pgTable, text, timestamp, uuid, boolean, integer, date } from "drizzle-orm/pg-core";
import { user } from "./user";

export const team = pgTable("team", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  sport: text("sport").notNull().default("soccer"),
  managerId: text("manager_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  logoUrl: text("logo_url"),
  location: text("location"),
  ageGroup: text("age_group"), // e.g., "U12", "Adult", "All Ages"
  gender: text("gender"), // "male", "female", "coed"
  teamType: text("team_type"), // "recreational", "travel", "both"
  skillLevel: text("skill_level"), // e.g., "Beginner", "Intermediate", "Advanced"
  fieldType: text("field_type"), // "turf", "grass", "both"
  tryoutMonths: text("tryout_months"), // JSON array of months or "open"
  seasonType: text("season_type"), // "full_season", "select_team"
  seasonStart: date("season_start"),
  seasonEnd: date("season_end"),
  maxPlayers: integer("max_players").default(20),
  currentPlayers: integer("current_players").default(0),
  registrationOpen: boolean("registration_open").default(true),
  registrationFee: integer("registration_fee"), // in cents
  practiceSchedule: text("practice_schedule"), // JSON string
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  website: text("website"),
  socialMedia: text("social_media"), // JSON object for social links
  requirements: text("requirements"), // JSON string for team requirements
  isPublic: boolean("is_public").default(true),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type TeamType = typeof team.$inferSelect;