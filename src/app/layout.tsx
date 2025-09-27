import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ToastProvider } from "@/components/ui/toast";
import NextTopLoader from "nextjs-toploader";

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
        <NextTopLoader easing="ease" showSpinner={false} color="var(--primary)" />
        <ToastProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {props.children}
            </main>
            <Footer />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
