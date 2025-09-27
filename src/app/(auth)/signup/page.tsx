import { type Metadata } from "next";
import Link from "next/link";
import SignUpForm from "./form";
import { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sign Up - PA Youth Sports",
};

export default function SignUpPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl">Sign up</CardTitle>
        <CardDescription>Create your account</CardDescription>
      </CardHeader>
      <CardContent>
        <SignUpForm />
      </CardContent>
      <CardFooter className="justify-center">
        <small className="text-muted-foreground">Already have an account?</small>
        <Link href={"/signin"} className="ml-2 text-sm font-bold leading-none text-primary hover:underline">
          Sign In
        </Link>
      </CardFooter>
    </>
  );
}
