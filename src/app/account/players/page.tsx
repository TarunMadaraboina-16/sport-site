import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMe } from "@/actions/user";
import { redirect } from "next/navigation";
import { AddPlayerDialog } from "@/components/add-player-dialog";

export default async function PlayersPage() {
  const me = await getMe();

  if (!me) {
    redirect("/signin");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">My Players</h1>
        <p className="text-lg text-muted-foreground">
          Manage your children/players for sports activities
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">No players added yet</p>
            <AddPlayerDialog variant="outline" />
          </div>
        </Card>
      </div>
    </div>
  );
}