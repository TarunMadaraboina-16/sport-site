import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/providers";
import Link from "next/link";
import { getMe } from "@/actions/user";
import SignOutButton from "./(routes)/(auth)/components/button-signout";
import { Footer } from "@/components/footer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sports Site",
  description: "Create leagues, manage teams, connect players",
};

type RootLayoutProps = {
  children: React.ReactNode;
}

export default async function RootLayout(props: RootLayoutProps) {
  const me = await getMe();

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <header className="border-b">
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
                  {me ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        {me.name}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem asChild>
                          <Link href="/account" className="w-full">
                            Account Settings
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer">
                          <SignOutButton className="w-full text-left" />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link href="/signin" className="hover:text-primary transition-colors">
                      Sign In
                    </Link>
                  )}
                </div>
              </nav>
            </div>
          </header>
          <main className="flex-1">
            <Providers>{props.children}</Providers>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
