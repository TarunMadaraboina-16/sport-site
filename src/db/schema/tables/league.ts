import { pgTable, text, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { generateId } from "better-auth";
import { user } from "./user";

export const league = pgTable("league", {
  id: text("id").primaryKey().$defaultFn(() => generateId()),
  name: text("name").notNull(),
  description: text("description"),
  sport: text("sport").notNull().default("soccer"),
  ownerId: text("owner_id").notNull(),
  location: text("location"),
  ageGroup: text("age_group"), // e.g., "U12", "Adult", "All Ages"
  skillLevel: text("skill_level"), // e.g., "Beginner", "Intermediate", "Advanced"
  maxTeams: integer("max_teams").default(16),
  registrationOpen: boolean("registration_open").default(true),
  registrationDeadline: timestamp("registration_deadline"),
  seasonStart: timestamp("season_start"),
  seasonEnd: timestamp("season_end"),
  rules: text("rules"), // JSON string for league-specific rules
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  isPublic: boolean("is_public").default(true),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});