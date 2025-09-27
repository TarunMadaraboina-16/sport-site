import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getTeams } from "@/actions/team";
import { redirect } from "next/navigation";
import { AddTeamDialog } from "@/components/team/add-team-dialog";
import { TeamActions } from "@/components/team/team-actions";
import Image from "next/image";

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
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
              <Card key={team.id} className="flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    {team.logoUrl && (
                      <Image
                        src={team.logoUrl}
                        alt={`${team.name} logo`}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <CardTitle className="text-lg">{team.name}</CardTitle>
                      <CardDescription className="space-y-1">
                        <div className="capitalize">{team.sport}</div>
                        {team.ageGroup && <div>Age: {team.ageGroup}</div>}
                        {team.gender && <div className="capitalize">{team.gender}</div>}
                        {team.teamType && <div className="capitalize">{team.teamType}</div>}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-end pt-2">
                  <TeamActions team={team} />
                </CardContent>
              </Card>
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