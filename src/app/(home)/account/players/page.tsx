import { PageLayout } from "@/components/layout/page-layout";
import { hasSession } from "@/lib/auth";
import { getPlayers } from "@/actions/player";
import { headers } from "next/headers";
import { AddPlayerDialog } from "@/components/player/add-player-dialog";
import { PlayerActions } from "@/components/player/player-actions";
import { EntityCard } from "@/components/shared/entity-card";
import { EmptyStateCard } from "@/components/shared/empty-state-card";

export default async function PlayersPage() {
  await hasSession(await headers());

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
          <EmptyStateCard
            message="No players added yet"
            action={<AddPlayerDialog variant="outline" />}
          />
        ) : (
          <>
            {players.map((player) => (
              <EntityCard
                key={player.id}
                avatarFallback={player.firstName[0]}
                title={player.firstName}
                subtitle="Soccer Player"
                layout="account"
                sections={[
                  {
                    title: "Details",
                    content: (
                      <div className="space-y-1">
                        <div>Age: {player.age}</div>
                        <div>Gender: {player.gender}</div>
                        {player.primarySport && <div>Sport: {player.primarySport}</div>}
                      </div>
                    )
                  }
                ]}
                actions={<PlayerActions player={player} />}
              />
            ))}
            <EmptyStateCard action={<AddPlayerDialog variant="outline" />} message="" />
          </>
        )}
      </div>
    </PageLayout>
  );
}