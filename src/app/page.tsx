import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { getMe } from "@/actions/user";
import SignOutButton from "./(routes)/(auth)/components/button-signout";

export default async function Home() {
  const me = await getMe();

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <main className="flex flex-col items-center gap-8">
        {me ? (
          <div className="flex flex-col items-center gap-5">
            <h2 className="text-2xl font-semibold">Hi, {me.name}</h2>
            <p className="text-muted-foreground">{me.email}</p>
            <SignOutButton />
          </div>
        ) : (
          <Link
            href={"/signin"}
            className={cn(buttonVariants({ variant: "default" }))}
          >
            Sign In
          </Link>
        )}
      </main>
    </div>
  );
}
