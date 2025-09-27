"use server";

import { db } from "@/db";
import { player } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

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

  await db.insert(player).values({
    parentId: session.user.id,
    firstName: data.firstName,
    lastName: data.lastName || null,
    age: data.age,
    gender: finalGender,
    primarySport: data.primarySport || null,
  });

  revalidatePath("/account/players");
}