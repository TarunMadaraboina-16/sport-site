"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth/client";
import SignOutButton from "@/app/(routes)/(auth)/components/button-signout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const AccountDropdown = () => {
  const { data: session, isPending, refetch } = useSession();
  const router = useRouter();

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
            render={
              <Link href="/account" className="w-full">
                Account Settings
              </Link>
            }
          />
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer">
            <SignOutButton className="w-full text-left" onSuccess={() => {
              refetch();
              router.push("/");
            }} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link href="/signin" className="hover:text-primary transition-colors">
      Sign In
    </Link>
  );
};