"use server";

import { db } from "@/db";
import { player, PlayerType } from "@/db/schema";
import { auth } from "@/lib/auth/server";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";

export async function getPlayers(): Promise<PlayerType[]> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return [];
  }

  return await db.select().from(player).where(eq(player.parentId, session.user.id));
}