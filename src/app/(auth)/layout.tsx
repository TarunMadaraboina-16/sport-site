import { Card } from "@/components/ui/card";
import Link from "next/link";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout(props: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="text-center">
          <Link href="/" className="hover:text-primary transition-colors">
            <h1 className="text-3xl font-bold tracking-tight">Sports Site</h1>
          </Link>
        </div>
        <Card>
          {props.children}
        </Card>
      </div>
    </div>
  );
}