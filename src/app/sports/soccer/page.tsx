import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import Link from "next/link";

export default function SoccerPage() {
  const sections = [
    {
      title: "Leagues",
      description: "Browse and join local soccer leagues",
      href: "/sports/soccer/leagues",
      items: ["Local leagues", "Youth divisions", "Adult leagues", "Create league"]
    },
    {
      title: "Teams",
      description: "Find teams or register your own",
      href: "/sports/soccer/teams",
      items: ["Browse teams", "Register team", "Team management", "Squad roster"]
    },
    {
      title: "Tournaments",
      description: "Competitive tournaments and cups",
      href: "/sports/soccer/tournaments",
      items: ["Local tournaments", "Seasonal cups", "Championship events", "Register tournament"]
    },
    {
      title: "Trainers",
      description: "Find qualified soccer trainers",
      href: "/sports/soccer/trainers",
      items: ["Individual training", "Group sessions", "All skill levels", "Local instructors"]
    }
  ];

  return (
    <PageLayout
      title="Soccer"
      description="Everything about the beautiful game"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Sports", href: "/sports" },
        { label: "Soccer" }
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link key={section.href} href={section.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {section.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}