import { type Metadata } from "next";
import SignInForm from "./form";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign In - PA Youth Sports",
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
      <div className="flex w-full flex-col rounded-2xl border border-foreground/10 px-8 py-8 md:w-96 bg-card shadow-lg">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground mt-2">Sign in to access your account</p>
        </div>
        <SignInForm />
        <div className="flex items-center justify-center gap-2 mt-6">
          <small className="text-muted-foreground">Don&apos;t have an account?</small>
          <Link href={"/signup"} className="text-sm font-bold leading-none text-primary hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
