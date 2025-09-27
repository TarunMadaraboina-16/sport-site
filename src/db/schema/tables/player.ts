import { pgTable, text, timestamp, integer } from "drizzle-orm/pg-core";
import { generateId } from "better-auth";
import { user } from "./user";

export const player = pgTable("player", {
  id: text("id").primaryKey().$defaultFn(() => generateId()),
  parentId: text("parent_id").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name"),
  age: integer("age").notNull(),
  gender: text("gender").notNull(), // allows custom gender text
  primarySport: text("primary_sport"), // e.g., "soccer", "basketball"
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type PlayerType = typeof player.$inferSelect;