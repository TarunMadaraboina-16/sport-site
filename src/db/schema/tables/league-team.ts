import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";
import { generateId } from "better-auth";
import { league } from "./league";
import { team } from "./team";

export const leagueTeam = pgTable("league_team", {
  id: text("id").primaryKey().$defaultFn(() => generateId()),
  leagueId: text("league_id").notNull(),
  teamId: text("team_id").notNull(),
  status: text("status").notNull().default("pending"), // "pending" | "approved" | "rejected"
  applicationMessage: text("application_message"),
  approvedAt: timestamp("approved_at"),
  rejectionReason: text("rejection_reason"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});