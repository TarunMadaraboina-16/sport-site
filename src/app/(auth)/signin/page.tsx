import { type Metadata } from "next";
import SignInForm from "./form";
import Link from "next/link";
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sign In - PA Youth Sports",
};

export default function SignInPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <SignInForm />
      </CardContent>
      <CardFooter className="justify-center">
        <small className="text-muted-foreground">Don&apos;t have an account?</small>
        <Link href={"/signup"} className="ml-2 text-sm font-bold leading-none text-primary hover:underline">
          Sign Up
        </Link>
      </CardFooter>
    </>
  );
}
