"use server";

import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function deleteAccount() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    throw new Error("Not authenticated");
  }

  try {
    await auth.api.deleteUser({
      headers: await headers(),
    });

    redirect("/");
  } catch (error) {
    throw new Error("Failed to delete account");
  }
}