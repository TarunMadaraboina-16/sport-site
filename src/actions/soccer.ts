"use server";

import { db } from "@/db";
import { team, player, trainer } from "@/db/schema";
import { eq, and, like } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { revalidateTag } from "next/cache";

type Team = typeof team.$inferSelect;
type Player = typeof player.$inferSelect;
type Trainer = typeof trainer.$inferSelect;

export type SoccerFilters = {
  category: "teams" | "players" | "trainers" | "all";
  ageGroup?: string;
  skillLevel?: string;
  location?: string;
  gender?: string;
  trainingType?: string;
  search?: string;
};

const cachedGetSoccerData = unstable_cache(
  async (filters: SoccerFilters) => {
    const { category, ageGroup, skillLevel, gender, trainingType, search } = filters;

    const results = {
      teams: [] as Team[],
      players: [] as Player[],
      trainers: [] as Trainer[]
    };

    // Fetch Teams
    if (category === "all" || category === "teams") {
      // Apply filters
      const conditions = [eq(team.sport, "soccer"), eq(team.isActive, true)];

      if (ageGroup) {
        conditions.push(eq(team.ageGroup, ageGroup));
      }
      if (skillLevel) {
        conditions.push(eq(team.skillLevel, skillLevel));
      }
      if (gender) {
        conditions.push(eq(team.gender, gender));
      }
      if (search) {
        conditions.push(like(team.name, `%${search}%`));
      }

      results.teams = await db.select().from(team).where(and(...conditions));
    }

    // Fetch Players
    if (category === "all" || category === "players") {
      const conditions = [eq(player.primarySport, "soccer")];

      if (gender) {
        conditions.push(eq(player.gender, gender));
      }
      if (search) {
        conditions.push(like(player.firstName, `%${search}%`));
      }

      results.players = await db.select().from(player).where(and(...conditions));
    }

    // Fetch Trainers
    if (category === "all" || category === "trainers") {
      const conditions = [
        eq(trainer.isPublic, true),
        eq(trainer.isActive, true)
      ];

      if (gender) {
        conditions.push(eq(trainer.genderServed, gender));
      }
      if (trainingType) {
        conditions.push(eq(trainer.trainingType, trainingType));
      }
      if (search) {
        conditions.push(like(trainer.name, `%${search}%`));
      }

      // For trainers, we need to check if "soccer" is in the sports array
      // This is a simplified version - in production you'd use proper JSON operators
      const allTrainers = await db.select().from(trainer).where(and(...conditions));
      results.trainers = allTrainers.filter(t =>
        t.sports && Array.isArray(t.sports) && t.sports.includes("soccer")
      );
    }

    return results;
  },
  ["soccer-data"],
  {
    tags: ["soccer-data", "teams", "players", "trainers"],
    revalidate: 3600 // 1 hour
  }
);

export async function getSoccerData(filters: SoccerFilters) {
  return cachedGetSoccerData(filters);
}

