import { pgTable, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { generateId } from "better-auth";

export const tournament = pgTable("tournament", {
  id: text("id").primaryKey().$defaultFn(() => generateId()),
  organizerId: text("organizer_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  sport: text("sport").notNull(), // e.g., "soccer", "fitness"
  logoUrl: text("logo_url"),
  location: text("location"),
  ageGroup: text("age_group"), // e.g., "U10", "U12"
  gender: text("gender"), // "male", "female", "coed"
  skillLevel: text("skill_level"), // "Beginner", "Intermediate", "Advanced"
  format: text("format"), // e.g., "Single Elimination", "Round Robin", "Bracket"
  startDate: text("start_date"), // ISO date string
  endDate: text("end_date"), // ISO date string
  maxTeams: integer("max_teams"),
  entryFee: integer("entry_fee"), // in cents
  registrationDeadline: text("registration_deadline"), // ISO date string
  registrationUrl: text("registration_url"),
  prizeInfo: text("prize_info"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  website: text("website"),
  requirements: text("requirements"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type TournamentType = typeof tournament.$inferSelect;