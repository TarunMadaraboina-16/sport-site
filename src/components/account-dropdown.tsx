"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useSession, signOut } from "@/lib/auth/client";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export const AccountDropdown = () => {
  const { data: session, isPending, refetch } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (isPending) {
    return <div className="w-16 h-6 bg-muted animate-pulse rounded"></div>;
  }

  if (session?.user) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
          {session.user.name}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={() => {
              if (pathname !== "/account") {
                router.push("/account");
              }
            }}
          >
            Account Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive focus:text-destructive cursor-pointer"
            closeOnClick={false}
            onClick={async () => {
              setIsSigningOut(true);
              try {
                await signOut();
                refetch();
                router.push("/");
              } catch (error) {
                console.error("Sign out error:", error);
              } finally {
                setIsSigningOut(false);
              }
            }}
          >
            {isSigningOut ? "Signing out..." : "Sign Out"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button
      render={
        <Link href="/signup">
          Sign Up
        </Link>
      }
    />
  );
};