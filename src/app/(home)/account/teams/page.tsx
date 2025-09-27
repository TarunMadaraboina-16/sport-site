import { Card } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getTeams } from "@/actions/team";
import { redirect } from "next/navigation";
import { AddTeamDialog } from "@/components/team/add-team-dialog";
import { TeamActions } from "@/components/team/team-actions";
import { EntityCard } from "@/components/ui/entity-card";

export default async function TeamsPage() {
  const me = await getMe();

  if (!me) {
    redirect("/signin");
  }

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
          <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">No teams added yet</p>
              <AddTeamDialog variant="outline" />
            </div>
          </Card>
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
            <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
              <div className="text-center">
                <AddTeamDialog variant="outline" />
              </div>
            </Card>
          </>
        )}
      </div>
    </PageLayout>
  );
}