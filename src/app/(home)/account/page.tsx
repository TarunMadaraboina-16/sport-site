import { PageLayout } from "@/components/layout/page-layout";
import { hasSession } from "@/lib/auth";
import { getPlayers } from "@/actions/player";
import { getTeams } from "@/actions/team";
import { getTrainers } from "@/actions/trainer";
import { headers } from "next/headers";
import { ProfileCard, AccountDetailsCard, DangerZoneCard, ManagementCard } from "@/components/account/account-cards";

export default async function AccountPage() {
  const session = await hasSession(await headers());
  const user = session.user;

  const players = await getPlayers();
  const teams = await getTeams();
  const trainers = await getTrainers();

  const managementCards = [
    {
      title: "Players",
      description: "Manage your children/players",
      href: "/account/players",
      count: players.length,
    },
    {
      title: "Teams",
      description: "List and manage your teams",
      href: "/account/teams",
      count: teams.length,
    },
    {
      title: "Trainers",
      description: "Manage your trainer profiles",
      href: "/account/trainers",
      count: trainers.length,
    },
    {
      title: "Camps",
      description: "List and manage camps",
      href: "/account/camps",
      count: 0,
      comingSoon: true,
    },
    {
      title: "Tournaments",
      description: "Manage tournament listings",
      href: "/account/tournaments",
      count: 0,
      comingSoon: true,
    },
  ];

  return (
    <PageLayout
      title="Account Dashboard"
      description="Manage your sports activities and listings"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Account" }
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProfileCard user={user} />
        <AccountDetailsCard user={user} />
        <DangerZoneCard />
        {managementCards.map((card) => (
          <ManagementCard key={card.title} card={card} />
        ))}
      </div>
    </PageLayout>
  );
}