import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getPlayers } from "@/actions/player";
import { getTeams } from "@/actions/team";
import { getTrainers } from "@/actions/trainer";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AccountPage() {
  const me = await getMe();

  if (!me) {
    redirect("/signin");
  }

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
      <div className="grid gap-6 md:grid-cols-2 mb-12">
        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Profile Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-3 pt-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Name</span>
              <span>{me.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Email</span>
              <span>{me.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Username</span>
              <span>{me.username || "Not set"}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Gender</span>
              <span className="capitalize">{me.gender}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Account Details</CardTitle>
            <CardDescription>Account status and role</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-3 pt-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Role</span>
              <span className="capitalize">{me.role}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Email Verified</span>
              <span>
                {me.emailVerified ? "Yes" : "No"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Member Since</span>
              <span>
                {me.createdAt ? new Date(me.createdAt).toLocaleDateString() : 'Unknown'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {managementCards.map((card) => (
          <Card key={card.title} className={`flex flex-col ${card.comingSoon ? "opacity-60" : ""}`}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between">
                {card.title}
                <span className="text-2xl font-bold text-primary">{card.count}</span>
              </CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end pt-2">
              {card.comingSoon ? (
                <div className="text-center py-2">
                  <span className="text-sm text-muted-foreground font-medium">COMING SOON</span>
                </div>
              ) : (
                <Link
                  href={card.href}
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
                >
                  Manage {card.title}
                </Link>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}