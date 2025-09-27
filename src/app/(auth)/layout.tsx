import { Card } from "@/components/ui/card";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout(props: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Sports Site</h1>
        </div>
        <Card className="w-full">
          {props.children}
        </Card>
      </div>
    </div>
  );
}