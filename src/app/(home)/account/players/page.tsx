import { Card } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getPlayers } from "@/actions/player";
import { redirect } from "next/navigation";
import { AddPlayerDialog } from "@/components/player/add-player-dialog";
import { PlayerActions } from "@/components/player/player-actions";
import { AccountEntityCard } from "@/components/ui/account-entity-card";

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
              <AccountEntityCard
                key={player.id}
                avatarFallback={player.firstName[0]}
                title={player.firstName}
                details={[
                  { value: `Age ${player.age}` },
                  { value: player.gender },
                  ...(player.primarySport ? [{ value: player.primarySport }] : [])
                ]}
                actions={<PlayerActions player={player} />}
              />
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