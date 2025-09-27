"use server";

import { db } from "@/db";
import { player, PlayerType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq, and } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export async function getPlayers(): Promise<PlayerType[]> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return [];
  }

  return await db.select().from(player).where(eq(player.parentId, session.user.id));
}

type CreatePlayerData = {
  firstName: string;
  lastName?: string;
  age: number;
  gender: "male" | "female" | "other";
  customGender?: string;
  primarySport?: string;
};

export async function createPlayer(data: CreatePlayerData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  const finalGender = data.gender === "other" && data.customGender
    ? data.customGender
    : data.gender;

  console.log("Creating player:", {
    parentId: session.user.id,
    firstName: data.firstName,
    lastName: data.lastName || null,
    age: data.age,
    gender: finalGender,
    primarySport: data.primarySport || null,
  });

  await db.insert(player).values({
    parentId: session.user.id,
    firstName: data.firstName,
    lastName: data.lastName || null,
    age: data.age,
    gender: finalGender,
    primarySport: data.primarySport || null,
  });

  revalidatePath("/account/players");
  revalidatePath("/account");
}

export async function deletePlayer(playerId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  console.log("Deleting player:", playerId, "for user:", session.user.id);

  await db.delete(player).where(
    and(
      eq(player.id, playerId),
      eq(player.parentId, session.user.id)
    )
  );

  revalidatePath("/account/players");
  revalidatePath("/account");
}

type UpdatePlayerData = {
  playerId: string;
  firstName: string;
  lastName?: string;
  age: number;
  gender: "male" | "female" | "other";
  customGender?: string;
  primarySport?: string;
};

export async function updatePlayer(data: UpdatePlayerData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return;
  }

  const finalGender = data.gender === "other" && data.customGender
    ? data.customGender
    : data.gender;

  console.log("Updating player:", data.playerId, "for user:", session.user.id);

  await db.update(player)
    .set({
      firstName: data.firstName,
      lastName: data.lastName || null,
      age: data.age,
      gender: finalGender,
      primarySport: data.primarySport || null,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(player.id, data.playerId),
        eq(player.parentId, session.user.id)
      )
    );

  revalidatePath("/account/players");
  revalidatePath("/account");
}