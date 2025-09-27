"use server";

import { db } from "@/db";
import { team, player, trainer } from "@/db/schema";
import { eq, and, gte, lte } from "drizzle-orm";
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
    // Clear logging of all filter parameters
    console.log("Soccer Filters Received:", JSON.stringify(filters, null, 2));

    const { category, ageGroup, gender, skillLevel, trainingType, search } = filters;

    const results = {
      teams: [] as Team[],
      players: [] as Player[],
      trainers: [] as Trainer[]
    };

    // STEP 1: Fetch Teams with SQL filters
    if (category === "all" || category === "teams") {
      console.log("Fetching teams...");

      const teamConditions = [eq(team.sport, "soccer"), eq(team.isActive, true)];

      // Apply direct SQL filters
      if (ageGroup) {
        console.log(`Team age group filter: ${ageGroup}`);
        teamConditions.push(eq(team.ageGroup, ageGroup));
      }
      if (gender) {
        console.log(`Team gender filter: ${gender}`);
        teamConditions.push(eq(team.gender, gender));
      }
      if (skillLevel) {
        console.log(`Team skill level filter: ${skillLevel}`);
        teamConditions.push(eq(team.skillLevel, skillLevel));
      }

      let teams = await db.select().from(team).where(and(...teamConditions));
      console.log(`Teams found after SQL filters: ${teams.length}`);

      // Apply search filter if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase().trim();
        console.log(`Applying team search: "${searchLower}"`);
        teams = teams.filter(t =>
          t.name.toLowerCase().includes(searchLower) ||
          (t.description && t.description.toLowerCase().includes(searchLower)) ||
          (t.location && t.location.toLowerCase().includes(searchLower))
        );
        console.log(`Teams found after search: ${teams.length}`);
      }

      results.teams = teams;
    }

    // STEP 2: Fetch Players with SQL filters
    if (category === "all" || category === "players") {
      console.log("Fetching players...");

      const playerConditions = [eq(player.primarySport, "soccer")];

      // Apply direct SQL filters
      if (gender) {
        console.log(`Player gender filter: ${gender}`);
        playerConditions.push(eq(player.gender, gender));
      }

      let players = await db.select().from(player).where(and(...playerConditions));
      console.log(`Players found after SQL filters: ${players.length}`);

      // Apply age group filter for players (convert U6 -> age range)
      if (ageGroup && AGE_GROUP_MAPPINGS[ageGroup as keyof typeof AGE_GROUP_MAPPINGS]) {
        const ageRange = AGE_GROUP_MAPPINGS[ageGroup as keyof typeof AGE_GROUP_MAPPINGS];
        console.log(`Player age group filter: ${ageGroup} (ages ${ageRange.minAge}-${ageRange.maxAge})`);

        players = players.filter(p => p.age >= ageRange.minAge && p.age <= ageRange.maxAge);
        console.log(`Players found after age group filter: ${players.length}`);
      }

      // Apply search filter if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase().trim();
        console.log(`Applying player search: "${searchLower}"`);
        players = players.filter(p =>
          p.firstName.toLowerCase().includes(searchLower) ||
          (p.lastName && p.lastName.toLowerCase().includes(searchLower))
        );
        console.log(`Players found after search: ${players.length}`);
      }

      results.players = players;
    }

    // STEP 3: Fetch Trainers with SQL filters
    if (category === "all" || category === "trainers") {
      console.log("Fetching trainers...");

      const trainerConditions = [
        eq(trainer.isPublic, true),
        eq(trainer.isActive, true)
      ];

      if (gender) {
        console.log(`Trainer gender served filter: ${gender}`);
        trainerConditions.push(eq(trainer.genderServed, gender));
      }

      let trainers = await db.select().from(trainer).where(and(...trainerConditions));
      console.log(`All trainers found: ${trainers.length}`);

      // Filter for soccer trainers
      trainers = trainers.filter(t =>
        t.sports && Array.isArray(t.sports) && t.sports.includes("soccer")
      );
      console.log(`Soccer trainers found: ${trainers.length}`);

      // Apply age group filter
      if (ageGroup) {
        console.log(`Trainer age group filter: ${ageGroup}`);
        trainers = trainers.filter(t =>
          t.ageGroups && Array.isArray(t.ageGroups) && t.ageGroups.includes(ageGroup)
        );
        console.log(`Trainers found after age group filter: ${trainers.length}`);
      }

      // Apply training type filter
      if (trainingType) {
        console.log(`Trainer training type filter: ${trainingType}`);
        trainers = trainers.filter(t => {
          if (trainingType === "both") {
            return t.trainingType === "both";
          }
          return t.trainingType === trainingType || t.trainingType === "both";
        });
        console.log(`Trainers found after training type filter: ${trainers.length}`);
      }

      // Apply search filter if provided
      if (search && search.trim()) {
        const searchLower = search.toLowerCase().trim();
        console.log(`Applying trainer search: "${searchLower}"`);
        trainers = trainers.filter(t =>
          t.name.toLowerCase().includes(searchLower) ||
          (t.description && t.description.toLowerCase().includes(searchLower)) ||
          (t.primaryAddress && t.primaryAddress.toLowerCase().includes(searchLower))
        );
        console.log(`Trainers found after search: ${trainers.length}`);
      }

      results.trainers = trainers;
    }

    console.log("Final results:", {
      teams: results.teams.length,
      players: results.players.length,
      trainers: results.trainers.length
    });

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

