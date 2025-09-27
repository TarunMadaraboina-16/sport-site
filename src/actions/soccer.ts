"use server";

import { db } from "@/db";
import { team, player, trainer } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { unstable_cache, revalidateTag } from "next/cache";
import { AGE_GROUP_MAPPINGS } from "@/lib/utils/age-groups";

type Team = typeof team.$inferSelect;
type Player = typeof player.$inferSelect;
type Trainer = typeof trainer.$inferSelect;

// Simplified, clean filter interface
export type SoccerFilters = {
  category: "teams" | "players" | "trainers" | "all";
  ageGroup?: string;      // Direct select value: "U6", "U8", etc.
  gender?: string;        // Direct select value: "male", "female", "coed"
  skillLevel?: string;    // Direct select value: "Beginner", etc.
  trainingType?: string;  // Direct select value: "individual", "group", "both"
  search?: string;        // Simple text search
};

const cachedGetSoccerData = unstable_cache(
  async (filters: SoccerFilters) => {

    const { category, ageGroup, gender, skillLevel, trainingType, search } = filters;

    const results = {
      teams: [] as Team[],
      players: [] as Player[],
      trainers: [] as Trainer[]
    };

    // STEP 1: Fetch Teams with SQL filters
    if (category === "all" || category === "teams") {
      const teamConditions = [eq(team.sport, "soccer"), eq(team.isActive, true)];

      // Apply direct SQL filters
      if (ageGroup) {
        teamConditions.push(eq(team.ageGroup, ageGroup));
      }
      if (gender) {
        teamConditions.push(eq(team.gender, gender));
      }
      if (skillLevel) {
        teamConditions.push(eq(team.skillLevel, skillLevel));
      }

      let teams = await db.select().from(team).where(and(...teamConditions));

      // Apply search filter if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase().trim();
        teams = teams.filter(t =>
          t.name.toLowerCase().includes(searchLower) ||
          (t.description && t.description.toLowerCase().includes(searchLower)) ||
          (t.location && t.location.toLowerCase().includes(searchLower))
        );
      }

      results.teams = teams;
    }

    // STEP 2: Fetch Players with SQL filters
    if (category === "all" || category === "players") {
      const playerConditions = [eq(player.primarySport, "soccer")];

      // Apply direct SQL filters
      if (gender) {
        playerConditions.push(eq(player.gender, gender));
      }

      let players = await db.select().from(player).where(and(...playerConditions));

      // Apply age group filter for players (convert U6 -> age range)
      if (ageGroup && AGE_GROUP_MAPPINGS[ageGroup as keyof typeof AGE_GROUP_MAPPINGS]) {
        const ageRange = AGE_GROUP_MAPPINGS[ageGroup as keyof typeof AGE_GROUP_MAPPINGS];
        players = players.filter(p => p.age >= ageRange.minAge && p.age <= ageRange.maxAge);
      }

      // Apply search filter if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase().trim();
        players = players.filter(p =>
          p.firstName.toLowerCase().includes(searchLower) ||
          (p.lastName && p.lastName.toLowerCase().includes(searchLower))
        );
      }

      results.players = players;
    }

    // STEP 3: Fetch Trainers with SQL filters
    if (category === "all" || category === "trainers") {
      const trainerConditions = [
        eq(trainer.isPublic, true),
        eq(trainer.isActive, true)
      ];

      if (gender) {
        trainerConditions.push(eq(trainer.genderServed, gender));
      }

      let trainers = await db.select().from(trainer).where(and(...trainerConditions));

      // Filter for soccer trainers
      trainers = trainers.filter(t =>
        t.sports && Array.isArray(t.sports) && t.sports.includes("soccer")
      );

      // Apply age group filter
      if (ageGroup) {
        trainers = trainers.filter(t =>
          t.ageGroups && Array.isArray(t.ageGroups) && t.ageGroups.includes(ageGroup)
        );
      }

      // Apply training type filter
      if (trainingType) {
        trainers = trainers.filter(t => {
          if (trainingType === "both") {
            return t.trainingType === "both";
          }
          return t.trainingType === trainingType || t.trainingType === "both";
        });
      }

      // Apply search filter if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase().trim();
        trainers = trainers.filter(t =>
          t.name.toLowerCase().includes(searchLower) ||
          (t.description && t.description.toLowerCase().includes(searchLower)) ||
          (t.primaryAddress && t.primaryAddress.toLowerCase().includes(searchLower))
        );
      }

      results.trainers = trainers;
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

