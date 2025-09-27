import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";
import { generateId } from "better-auth";
import { team } from "./team";
import { player } from "./player";

export const teamPlayer = pgTable("team_player", {
  id: text("id").primaryKey().$defaultFn(() => generateId()),
  teamId: text("team_id").notNull(),
  playerId: text("player_id").notNull(),
  status: text("status").notNull().default("pending"), // "pending" | "approved" | "rejected"
  position: text("position"), // position on this specific team
  jerseyNumber: text("jersey_number"),
  joinedAt: timestamp("joined_at"),
  applicationMessage: text("application_message"),
  rejectionReason: text("rejection_reason"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});