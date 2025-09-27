import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sports Site",
  description: "Create leagues, manage teams, connect players",
};

type RootLayoutProps = {
  children: React.ReactNode;
}

export default function RootLayout(props: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={cn("root", inter.className)}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Providers>{props.children}</Providers>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
