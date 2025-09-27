"use server";

import { db } from "@/db";
import { trainer, TrainerType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq, and } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";

export async function getTrainers(): Promise<TrainerType[]> {
  return await db.select().from(trainer);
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
};

export async function createTrainer(data: CreateTrainerData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  await db.insert(trainer).values({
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
    isPublic: true,
    isActive: true,
  });

  revalidatePath("/account/trainers");
  revalidatePath("/account");
  revalidateTag("soccer-data");
  revalidateTag("trainers");
}

export async function deleteTrainer(trainerId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  await db.delete(trainer).where(eq(trainer.id, trainerId));

  revalidatePath("/account/trainers");
  revalidatePath("/account");
  revalidateTag("soccer-data");
  revalidateTag("trainers");
}

type UpdateTrainerData = CreateTrainerData & {
  trainerId: string;
};

export async function updateTrainer(data: UpdateTrainerData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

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
      isPublic: true,
      isActive: true,
      updatedAt: new Date(),
    })
    .where(eq(trainer.id, data.trainerId));

  revalidatePath("/account/trainers");
  revalidatePath("/account");
  revalidateTag("soccer-data");
  revalidateTag("trainers");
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