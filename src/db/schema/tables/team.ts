import { pgTable, text, timestamp, uuid, boolean, integer } from "drizzle-orm/pg-core";
import { user } from "./user";
import { league } from "./league";

export const team = pgTable("team", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  sport: text("sport").notNull().default("soccer"),
  managerId: uuid("manager_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  leagueId: uuid("league_id").references(() => league.id, { onDelete: "set null" }),
  location: text("location"),
  ageGroup: text("age_group"), // e.g., "U12", "Adult", "All Ages"
  skillLevel: text("skill_level"), // e.g., "Beginner", "Intermediate", "Advanced"
  maxPlayers: integer("max_players").default(20),
  currentPlayers: integer("current_players").default(0),
  registrationOpen: boolean("registration_open").default(true),
  registrationFee: integer("registration_fee"), // in cents
  practiceSchedule: text("practice_schedule"), // JSON string
  homeField: text("home_field"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  requirements: text("requirements"), // JSON string for team requirements
  isPublic: boolean("is_public").default(true),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});