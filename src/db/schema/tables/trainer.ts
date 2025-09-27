import { pgTable, text, timestamp, uuid, boolean, integer, json } from "drizzle-orm/pg-core";
import { user } from "./user";

export const trainer = pgTable("trainer", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(), // Name of Organization/Individual
  description: text("description"),
  managerId: text("manager_id").notNull().references(() => user.id, { onDelete: "cascade" }),

  // Basic Information
  logoUrl: text("logo_url"),
  primaryAddress: text("primary_address"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  website: text("website"),

  // Trainer Type
  trainerType: text("trainer_type").notNull(), // "independent" | "business"

  // Training Details
  trainingLocation: text("training_location").notNull(), // "indoor" | "outdoor" | "both"
  trainingType: text("training_type").notNull(), // "individual" | "group" | "both"
  willingToTravel: boolean("willing_to_travel").default(false),

  // Schedule & Availability
  daysOfWeek: json("days_of_week").$type<string[]>(), // ["monday", "tuesday", etc.]
  timeSlots: json("time_slots").$type<string[]>(), // ["morning", "noon", "evening"]

  // Demographics they serve
  ageGroups: json("age_groups").$type<string[]>(), // Age groups they work with
  genderServed: text("gender_served"), // "male" | "female" | "both"

  // Pricing
  individualPriceMin: integer("individual_price_min"), // in cents
  individualPriceMax: integer("individual_price_max"), // in cents
  groupPriceMin: integer("group_price_min"), // in cents
  groupPriceMax: integer("group_price_max"), // in cents

  // Qualifications
  accolades: json("accolades").$type<string[]>(), // Array of accolades/achievements
  certificates: json("certificates").$type<string[]>(), // Training certificates

  // Sports they specialize in
  sports: json("sports").$type<string[]>().notNull().default(["soccer"]), // Sports they train

  // Visibility
  isPublic: boolean("is_public").default(true),
  isActive: boolean("is_active").default(true),

  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type TrainerType = typeof trainer.$inferSelect;