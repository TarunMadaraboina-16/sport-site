"use server";

import { db } from "@/db";
import { trainer, TrainerType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq, and } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export async function getTrainers(): Promise<TrainerType[]> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return [];
  }

  return await db.select().from(trainer).where(eq(trainer.managerId, session.user.id));
}

type CreateTrainerData = {
  name: string;
  description?: string;
  logoUrl?: string;
  primaryAddress?: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  trainerType: "independent" | "business";
  trainingLocation: "indoor" | "outdoor" | "both";
  trainingType: "individual" | "group" | "both";
  willingToTravel?: boolean;
  daysOfWeek?: string[];
  timeSlots?: string[];
  ageGroups?: string[];
  genderServed?: "male" | "female" | "both";
  individualPriceMin?: number;
  individualPriceMax?: number;
  groupPriceMin?: number;
  groupPriceMax?: number;
  accolades?: string[];
  certificates?: string[];
  sports: string[];
  isPublic?: boolean;
  isActive?: boolean;
};

export async function createTrainer(data: CreateTrainerData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  console.log("Creating trainer:", {
    managerId: session.user.id,
    ...data,
  });

  await db.insert(trainer).values({
    managerId: session.user.id,
    name: data.name,
    description: data.description || null,
    logoUrl: data.logoUrl || null,
    primaryAddress: data.primaryAddress || null,
    contactEmail: data.contactEmail || null,
    contactPhone: data.contactPhone || null,
    website: data.website || null,
    trainerType: data.trainerType,
    trainingLocation: data.trainingLocation,
    trainingType: data.trainingType,
    willingToTravel: data.willingToTravel || false,
    daysOfWeek: data.daysOfWeek || null,
    timeSlots: data.timeSlots || null,
    ageGroups: data.ageGroups || null,
    genderServed: data.genderServed || null,
    individualPriceMin: data.individualPriceMin || null,
    individualPriceMax: data.individualPriceMax || null,
    groupPriceMin: data.groupPriceMin || null,
    groupPriceMax: data.groupPriceMax || null,
    accolades: data.accolades || null,
    certificates: data.certificates || null,
    sports: data.sports,
    isPublic: data.isPublic !== undefined ? data.isPublic : true,
    isActive: data.isActive !== undefined ? data.isActive : true,
  });

  revalidatePath("/account/trainers");
  revalidatePath("/account");
}

export async function deleteTrainer(trainerId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  console.log("Deleting trainer:", trainerId, "for user:", session.user.id);

  await db.delete(trainer).where(
    and(
      eq(trainer.id, trainerId),
      eq(trainer.managerId, session.user.id)
    )
  );

  revalidatePath("/account/trainers");
  revalidatePath("/account");
}

type UpdateTrainerData = CreateTrainerData & {
  trainerId: string;
};

export async function updateTrainer(data: UpdateTrainerData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  console.log("Updating trainer:", data.trainerId, "for user:", session.user.id);

  await db.update(trainer)
    .set({
      name: data.name,
      description: data.description || null,
      logoUrl: data.logoUrl || null,
      primaryAddress: data.primaryAddress || null,
      contactEmail: data.contactEmail || null,
      contactPhone: data.contactPhone || null,
      website: data.website || null,
      trainerType: data.trainerType,
      trainingLocation: data.trainingLocation,
      trainingType: data.trainingType,
      willingToTravel: data.willingToTravel || false,
      daysOfWeek: data.daysOfWeek || null,
      timeSlots: data.timeSlots || null,
      ageGroups: data.ageGroups || null,
      genderServed: data.genderServed || null,
      individualPriceMin: data.individualPriceMin || null,
      individualPriceMax: data.individualPriceMax || null,
      groupPriceMin: data.groupPriceMin || null,
      groupPriceMax: data.groupPriceMax || null,
      accolades: data.accolades || null,
      certificates: data.certificates || null,
      sports: data.sports,
      isPublic: data.isPublic !== undefined ? data.isPublic : true,
      isActive: data.isActive !== undefined ? data.isActive : true,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(trainer.id, data.trainerId),
        eq(trainer.managerId, session.user.id)
      )
    );

  revalidatePath("/account/trainers");
  revalidatePath("/account");
}

export async function getPublicTrainers(sport?: string): Promise<TrainerType[]> {
  const conditions = [
    eq(trainer.isPublic, true),
    eq(trainer.isActive, true)
  ];

  if (sport) {
    // Note: This would need a more complex query for JSON array search in production
    conditions.push(eq(trainer.sports, [sport]));
  }

  return await db.select().from(trainer).where(and(...conditions));
}