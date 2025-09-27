import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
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
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8 py-8">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/sports">Sports</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Soccer</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Soccer</h1>
        <p className="text-lg text-muted-foreground">
          Everything about the beautiful game
        </p>
      </div>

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

    </div>
  );
}