import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMe } from "@/actions/user";
import { getPlayers } from "@/actions/player";
import { getTeams } from "@/actions/team";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AccountPage() {
  const me = await getMe();

  if (!me) {
    redirect("/signin");
  }

  const players = await getPlayers();
  const teams = await getTeams();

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
      title: "Training",
      description: "Manage training sessions",
      href: "/account/training",
      count: 0,
      comingSoon: true,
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
    <div className="mx-auto max-w-7xl px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Account Dashboard</h1>
        <p className="text-lg text-muted-foreground">
          Manage your sports activities and listings
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-12">
        <Card>
          <CardHeader className="py-4">
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <p className="text-muted-foreground">{me.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <p className="text-muted-foreground">{me.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Username</label>
              <p className="text-muted-foreground">{me.username || "Not set"}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Gender</label>
              <p className="text-muted-foreground capitalize">{me.gender}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="py-4">
            <CardTitle>Account Details</CardTitle>
            <CardDescription>Account status and role</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Role</label>
              <p className="text-muted-foreground capitalize">{me.role}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Email Verified</label>
              <p className="text-muted-foreground">
                {me.emailVerified ? "Yes" : "No"}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Member Since</label>
              <p className="text-muted-foreground">
                {new Date(me.createdAt).toLocaleDateString()}
              </p>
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
    </div>
  );
}