import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getPlayers } from "@/actions/player";
import { redirect } from "next/navigation";
import { AddPlayerDialog } from "@/components/player/add-player-dialog";
import { PlayerActions } from "@/components/player/player-actions";

export default async function PlayersPage() {
  const me = await getMe();

  if (!me) {
    redirect("/signin");
  }

  const players = await getPlayers();

  return (
    <PageLayout
      title="My Players"
      description="Manage your children/players for sports activities"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account" },
        { label: "Players" }
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {players.length === 0 ? (
          <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">No players added yet</p>
              <AddPlayerDialog variant="outline" />
            </div>
          </Card>
        ) : (
          <>
            {players.map((player) => (
              <Card key={player.id} className="flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">
                    {player.firstName} {player.lastName}
                  </CardTitle>
                  <CardDescription className="space-y-1">
                    <div>Age {player.age}</div>
                    <div className="capitalize">{player.gender}</div>
                    {player.primarySport && <div className="capitalize">{player.primarySport}</div>}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-end pt-2">
                  <PlayerActions player={player} />
                </CardContent>
              </Card>
            ))}
            <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
              <div className="text-center">
                <AddPlayerDialog variant="outline" />
              </div>
            </Card>
          </>
        )}
      </div>
    </PageLayout>
  );
}