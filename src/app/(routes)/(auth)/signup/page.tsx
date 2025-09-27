import { type Metadata } from "next";
import Link from "next/link";
import SignUpForm from "./form";

export const metadata: Metadata = {
  title: "Sign Up - PA Youth Sports",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex w-full flex-col rounded-2xl border border-foreground/10 px-8 py-8 md:w-96 bg-card shadow-lg">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Sign up</h1>
          <p className="text-muted-foreground mt-2">Create your account</p>
        </div>
        <SignUpForm />
        <div className="flex items-center justify-center gap-2 mt-6">
          <small className="text-muted-foreground">Already have an account?</small>
          <Link href={"/signin"} className="text-sm font-bold leading-none text-primary hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
