import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";
import { team } from "./team";
import { player } from "./player";

export const teamPlayer = pgTable("team_player", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").notNull().references(() => team.id, { onDelete: "cascade" }),
  playerId: uuid("player_id").notNull().references(() => player.id, { onDelete: "cascade" }),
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