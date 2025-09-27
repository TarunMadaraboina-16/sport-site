import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getPlayers } from "@/actions/player";
import { getTeams } from "@/actions/team";
import { getTrainers } from "@/actions/trainer";
import { redirect } from "next/navigation";
import Link from "next/link";
import { VerifyEmailButton } from "@/components/auth/verify-email-button";
import { DeleteAccountDialog } from "@/components/account/delete-account-dialog";
import { Button } from "@/components/ui/button";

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
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Name</span>
              <span>{me.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Email</span>
              <span>{me.email}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Details</CardTitle>
            <CardDescription>Account status and role</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Role</span>
              <span className="capitalize">{me.role}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Email Verified</span>
              <div className="flex items-center">
                <span>
                  {me.emailVerified ? "Yes" : "No"}
                </span>
                {!me.emailVerified && <VerifyEmailButton />}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">Member Since</span>
              <span>
                {me.createdAt ? new Date(me.createdAt).toLocaleDateString() : 'Unknown'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>Permanently delete your account and its data.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-end">
            <DeleteAccountDialog />
          </CardContent>
        </Card>
        {managementCards.map((card) => (
          <Card key={card.title} className={`flex flex-col ${card.comingSoon ? "opacity-60" : ""}`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {card.title}
                <span className="text-xl font-bold text-primary">{card.count}</span>
              </CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
              {card.comingSoon ? (
                <Button variant="secondary" disabled>
                  Coming Soon
                </Button>
              ) : (
                <Button render={<Link href={card.href} />}>
                  Manage {card.title}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}