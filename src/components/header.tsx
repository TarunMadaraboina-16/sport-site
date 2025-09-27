import Link from "next/link";
import { Suspense } from "react";
import { AccountDropdown } from "@/components/account-dropdown";

export const Header = () => {
  return (
    <header className="bg-muted/50 border-b">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold">
              Sports Site
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </div>
          </div>
          <div className="flex items-center">
            <Suspense fallback={<div className="w-16 h-6 bg-muted animate-pulse rounded"></div>}>
              <AccountDropdown />
            </Suspense>
          </div>
        </nav>
      </div>
    </header>
  );
};