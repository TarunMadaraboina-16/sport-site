"use server";

import { db } from "@/db";
import { team, TeamType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq, and } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export async function getTeams(): Promise<TeamType[]> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return [];
  }

  return await db.select().from(team).where(eq(team.managerId, session.user.id));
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

  console.log("Creating team:", {
    managerId: session.user.id,
    ...data,
  });

  await db.insert(team).values({
    managerId: session.user.id,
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
}

export async function deleteTeam(teamId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  console.log("Deleting team:", teamId, "for user:", session.user.id);

  await db.delete(team).where(
    and(
      eq(team.id, teamId),
      eq(team.managerId, session.user.id)
    )
  );

  revalidatePath("/account/teams");
  revalidatePath("/account");
}

type UpdateTeamData = CreateTeamData & {
  teamId: string;
};

export async function updateTeam(data: UpdateTeamData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  console.log("Updating team:", data.teamId, "for user:", session.user.id);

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
    .where(
      and(
        eq(team.id, data.teamId),
        eq(team.managerId, session.user.id)
      )
    );

  revalidatePath("/account/teams");
  revalidatePath("/account");
}