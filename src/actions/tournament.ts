"use server";

import { db } from "@/db";
import { tournament, TournamentType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

type CreateTournamentData = {
  name: string;
  description?: string;
  sport: string;
  logoUrl?: string;
  location?: string;
  ageGroup?: string;
  gender?: "male" | "female" | "coed";
  skillLevel?: string;
  format?: string;
  startDate?: string;
  endDate?: string;
  maxTeams?: number;
  entryFee?: number;
  registrationDeadline?: string;
  registrationUrl?: string;
  prizeInfo?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  requirements?: string;
};

export async function createTournament(data: CreateTournamentData) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  const [newTournament] = await db
    .insert(tournament)
    .values({
      ...data,
      organizerId: session.user.id,
    })
    .returning();

  revalidatePath("/sports/soccer");
  revalidatePath("/account/tournaments");

  return newTournament;
}

export async function getTournaments() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  return await db.select().from(tournament).where(eq(tournament.organizerId, session.user.id));
}

export async function updateTournament(id: string, data: Partial<CreateTournamentData>) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  const [updatedTournament] = await db
    .update(tournament)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(tournament.id, id))
    .returning();

  revalidatePath("/sports/soccer");
  revalidatePath("/account/tournaments");

  return updatedTournament;
}

export async function deleteTournament(id: string) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  await db.delete(tournament).where(eq(tournament.id, id));

  revalidatePath("/sports/soccer");
  revalidatePath("/account/tournaments");
}