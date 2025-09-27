"use server";

import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";

export async function sendVerificationEmail() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return {
        error: "You must be logged in to send verification email",
      };
    }

    if (session.user.emailVerified) {
      return {
        error: "Your email is already verified",
      };
    }

    // Use Better Auth's built-in API to send verification email
    const result = await auth.api.sendVerificationEmail({
      body: {
        email: session.user.email,
      },
    });

    if (!result || !result.status) {
      return {
        error: "Failed to send verification email",
      };
    }

    return {
      success: true,
      message: "Verification email sent successfully",
    };
  } catch (error) {
    console.error("Send verification email error:", error);
    return {
      error: "An unexpected error occurred",
    };
  }
}