import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";
import { league } from "./league";
import { team } from "./team";

export const leagueTeam = pgTable("league_team", {
  id: uuid("id").defaultRandom().primaryKey(),
  leagueId: uuid("league_id").notNull().references(() => league.id, { onDelete: "cascade" }),
  teamId: uuid("team_id").notNull().references(() => team.id, { onDelete: "cascade" }),
  status: text("status").notNull().default("pending"), // "pending" | "approved" | "rejected"
  applicationMessage: text("application_message"),
  approvedAt: timestamp("approved_at"),
  rejectionReason: text("rejection_reason"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});