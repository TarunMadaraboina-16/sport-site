import { db } from "@/db";
import { headers as nextHeaders } from "next/headers";
import { redirect } from "next/navigation";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { sendEmail } from "@/lib/email/resend";
import { VerifyEmailTemplate } from "@/lib/email/templates/verify-email";
import { cache } from "react";

export const auth = betterAuth({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    deleteUser: {
      enabled: true,
    },
  },
  emailVerification: {
    sendOnSignUp: false, // We'll trigger manually
    async sendVerificationEmail({ user, url }) {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

      // Replace the callbackURL to redirect to /account instead of /
      const accountUrl = url.replace('callbackURL=/', 'callbackURL=/account');
      const fullUrl = accountUrl.startsWith("http") ? accountUrl : `${baseUrl}${accountUrl}`;

      await sendEmail({
        to: user.email,
        subject: "Verify your email address - Sports Site",
        react: VerifyEmailTemplate({
          name: user.name,
          verificationUrl: fullUrl,
        }),
      });
    },
  },
  telemetry: {
    enabled: false,
  },
});

export type Session = typeof auth.$Infer.Session;
export type User = Session["user"];

// Auth utility functions
export const getSession = cache(async (headerObject?: Headers): Promise<Session | null> => {
  const headersToUse = headerObject || await nextHeaders();
  return await auth.api.getSession({ headers: headersToUse });
});

export const hasSession = async (headerObject?: Headers): Promise<Session> => {
  const session = await getSession(headerObject);
  if (!session) {
    redirect('/signin');
  }
  return session;
};