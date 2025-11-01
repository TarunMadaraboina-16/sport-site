import { PageLayout } from "@/components/layout/page-layout";
import { hasSession } from "@/lib/auth";
import { getTeams } from "@/actions/team";
import { headers } from "next/headers";
import { AddTeamDialog } from "@/components/team/add-team-dialog";
import { TeamActions } from "@/components/team/team-actions";
import { EntityCard } from "@/components/shared/entity-card";
import { EmptyStateCard } from "@/components/shared/empty-state-card";

export default async function TeamsPage() {
  await hasSession(await headers());

  const teams = await getTeams();

  return (
    <PageLayout
      title="My Teams"
      description="Manage your team listings and information"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account" },
        { label: "Teams" }
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {teams.length === 0 ? (
          <EmptyStateCard
            message="No teams added yet"
            action={<AddTeamDialog variant="outline" />}
          />
        ) : (
          <>
            {teams.map((team) => (
              <EntityCard
                key={team.id}
                avatarSrc={team.logoUrl}
                avatarFallback={team.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                title={team.name}
                subtitle={team.teamType ? `${team.teamType.charAt(0).toUpperCase() + team.teamType.slice(1)} Team` : 'Soccer Team'}
                description={team.description}
                layout="account"
                sections={[
                  {
                    title: "Details",
                    content: (
                      <div className="space-y-1">
                        {team.ageGroup && <div>{team.ageGroup}</div>}
                        {team.gender && <div>{team.gender}</div>}
                        {team.skillLevel && <div>{team.skillLevel}</div>}
                      </div>
                    )
                  },
                  {
                    title: "Contact",
                    content: (
                      <div className="space-y-1">
                        {team.contactEmail && <div className="truncate">{team.contactEmail}</div>}
                        {team.contactPhone && <div>{team.contactPhone}</div>}
                        {!team.contactEmail && !team.contactPhone && <div>Not specified</div>}
                      </div>
                    )
                  },
                  {
                    title: "Location",
                    content: team.location || 'Not specified'
                  }
                ]}
                actions={<TeamActions team={team} />}
              />
            ))}
            <EmptyStateCard action={<AddTeamDialog variant="outline" />} message="" />
          </>
        )}
      </div>
    </PageLayout>
  );
}