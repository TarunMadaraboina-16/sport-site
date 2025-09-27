"use server";

import { db } from "@/db";
import { team, TeamType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq, and } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";

export async function getTeams(): Promise<TeamType[]> {
  return await db.select().from(team);
}

type CreateTeamData = {
  name: string;
  description?: string;
  sport: string;
  logoUrl?: string;
  location?: string;
  ageGroup?: string;
  gender?: "male" | "female" | "coed";
  teamType?: "recreational" | "travel" | "both";
  skillLevel?: string;
  fieldType?: "turf" | "grass" | "both";
  tryoutMonths?: string[];
  seasonType?: "full_season" | "select_team";
  seasonStart?: string;
  seasonEnd?: string;
  maxPlayers?: number;
  registrationFee?: number;
  practiceSchedule?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  socialMedia?: Record<string, string>;
  requirements?: string;
};

export async function createTeam(data: CreateTeamData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  await db.insert(team).values({
    name: data.name,
    description: data.description || null,
    sport: data.sport,
    logoUrl: data.logoUrl || null,
    location: data.location || null,
    ageGroup: data.ageGroup || null,
    gender: data.gender || null,
    teamType: data.teamType || null,
    skillLevel: data.skillLevel || null,
    fieldType: data.fieldType || null,
    tryoutMonths: data.tryoutMonths ? JSON.stringify(data.tryoutMonths) : null,
    seasonType: data.seasonType || null,
    seasonStart: data.seasonStart || null,
    seasonEnd: data.seasonEnd || null,
    maxPlayers: data.maxPlayers || 20,
    registrationFee: data.registrationFee || null,
    practiceSchedule: data.practiceSchedule || null,
    contactEmail: data.contactEmail || null,
    contactPhone: data.contactPhone || null,
    website: data.website || null,
    socialMedia: data.socialMedia ? JSON.stringify(data.socialMedia) : null,
    requirements: data.requirements || null,
  });

  revalidatePath("/account/teams");
  revalidatePath("/account");
  revalidateTag("soccer-data");
  revalidateTag("teams");
}

export async function deleteTeam(teamId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  await db.delete(team).where(eq(team.id, teamId));

  revalidatePath("/account/teams");
  revalidatePath("/account");
  revalidateTag("soccer-data");
  revalidateTag("teams");
}

type UpdateTeamData = CreateTeamData & {
  teamId: string;
};

export async function updateTeam(data: UpdateTeamData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  await db.update(team)
    .set({
      name: data.name,
      description: data.description || null,
      sport: data.sport,
      logoUrl: data.logoUrl || null,
      location: data.location || null,
      ageGroup: data.ageGroup || null,
      gender: data.gender || null,
      teamType: data.teamType || null,
      skillLevel: data.skillLevel || null,
      fieldType: data.fieldType || null,
      tryoutMonths: data.tryoutMonths ? JSON.stringify(data.tryoutMonths) : null,
      seasonType: data.seasonType || null,
      seasonStart: data.seasonStart || null,
      seasonEnd: data.seasonEnd || null,
      maxPlayers: data.maxPlayers || 20,
      registrationFee: data.registrationFee || null,
      practiceSchedule: data.practiceSchedule || null,
      contactEmail: data.contactEmail || null,
      contactPhone: data.contactPhone || null,
      website: data.website || null,
      socialMedia: data.socialMedia ? JSON.stringify(data.socialMedia) : null,
      requirements: data.requirements || null,
      updatedAt: new Date(),
    })
    .where(eq(team.id, data.teamId));

  revalidatePath("/account/teams");
  revalidatePath("/account");
  revalidateTag("soccer-data");
  revalidateTag("teams");
}