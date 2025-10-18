"use server";

import { db } from "@/db";
import { camp, CampType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

type CreateCampData = {
  name: string;
  description?: string;
  sport: string;
  logoUrl?: string;
  location?: string;
  ageGroup?: string;
  gender?: "male" | "female" | "coed";
  skillLevel?: string;
  startDate?: string;
  endDate?: string;
  schedule?: string;
  maxParticipants?: number;
  registrationFee?: number;
  registrationDeadline?: string;
  registrationUrl?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  requirements?: string;
};

export async function createCamp(data: CreateCampData) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  const [newCamp] = await db
    .insert(camp)
    .values({
      ...data,
      organizerId: session.user.id,
    })
    .returning();

  revalidatePath("/sports/soccer");
  revalidatePath("/account/camps");

  return newCamp;
}

export async function getCamps() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  return await db.select().from(camp).where(eq(camp.organizerId, session.user.id));
}

export async function updateCamp(id: string, data: Partial<CreateCampData>) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  const [updatedCamp] = await db
    .update(camp)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(camp.id, id))
    .returning();

  revalidatePath("/sports/soccer");
  revalidatePath("/account/camps");

  return updatedCamp;
}

export async function deleteCamp(id: string) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  await db.delete(camp).where(eq(camp.id, id));

  revalidatePath("/sports/soccer");
  revalidatePath("/account/camps");
}