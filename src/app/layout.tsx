import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Sports Site",
  description: "Find teams, players, and trainers in your area",
};

type RootLayoutProps = {
  children: React.ReactNode;
}

export default function RootLayout(props: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="root">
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
