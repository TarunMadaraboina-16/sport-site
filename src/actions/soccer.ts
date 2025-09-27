"use server";

import { db } from "@/db";
import { team, player, trainer } from "@/db/schema";
import { eq, and, like } from "drizzle-orm";
import { unstable_cache, revalidateTag } from "next/cache";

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
      // Handle search later in JavaScript for more flexible searching

      results.teams = await db.select().from(team).where(and(...conditions));
    }

    // Fetch Players
    if (category === "all" || category === "players") {
      const conditions = [eq(player.primarySport, "soccer")];

      if (gender) {
        conditions.push(eq(player.gender, gender));
      }
      // Handle search later in JavaScript for more flexible searching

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
      const allTrainers = await db.select().from(trainer).where(and(...conditions));
      results.trainers = allTrainers.filter(t =>
        t.sports && Array.isArray(t.sports) && t.sports.includes("soccer")
      );
    }

    // Apply age group filter for trainers
    if (ageGroup) {
      results.trainers = results.trainers.filter(t =>
        t.ageGroups && Array.isArray(t.ageGroups) && t.ageGroups.includes(ageGroup)
      );
    }

    // Apply training type filter for trainers
    if (trainingType) {
      results.trainers = results.trainers.filter(t => {
        if (trainingType === "both") {
          return t.trainingType === "both";
        }
        return t.trainingType === trainingType || t.trainingType === "both";
      });
    }

    // Apply search filtering across all relevant fields
    if (search) {
      const searchLower = search.toLowerCase();

      results.teams = results.teams.filter(t =>
        t.name.toLowerCase().includes(searchLower) ||
        (t.description && t.description.toLowerCase().includes(searchLower)) ||
        (t.location && t.location.toLowerCase().includes(searchLower))
      );

      results.players = results.players.filter(p =>
        p.firstName.toLowerCase().includes(searchLower) ||
        (p.lastName && p.lastName.toLowerCase().includes(searchLower))
      );

      results.trainers = results.trainers.filter(t =>
        t.name.toLowerCase().includes(searchLower) ||
        (t.description && t.description.toLowerCase().includes(searchLower)) ||
        (t.primaryAddress && t.primaryAddress.toLowerCase().includes(searchLower))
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

// Store last refresh times per user in memory (in production, use Redis/KV store)
const lastRefreshMap = new Map<string, number>();

export async function invalidateSoccerData(userId?: string) {
  "use server";

  const now = Date.now();
  const cooldownMs = 5 * 60 * 1000; // 5 minutes

  // Check if user has refreshed recently
  if (userId) {
    const lastRefresh = lastRefreshMap.get(userId);
    if (lastRefresh && (now - lastRefresh) < cooldownMs) {
      // Return error with remaining time
      return {
        error: true,
        lastRefresh,
        remaining: cooldownMs - (now - lastRefresh)
      };
    }
  }

  // Perform the refresh
  revalidateTag("soccer-data");

  // Store the refresh time
  if (userId) {
    lastRefreshMap.set(userId, now);
  }

  return {
    error: false,
    timestamp: now
  };
}

