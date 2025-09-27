import { db } from "@/db";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { sendEmail } from "@/lib/email/resend";
import { VerifyEmailTemplate } from "@/lib/email/templates/verify-email";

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
});
