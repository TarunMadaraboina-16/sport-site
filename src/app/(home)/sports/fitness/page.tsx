import { PageLayout } from "@/components/layout/page-layout";
import { db } from "@/db";
import { trainer } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { EntityCard } from "@/components/ui/entity-card";
import { Badge } from "@/components/ui/badge";
import { SUPPORTED_AGE_GROUPS } from "@/lib/utils/age-groups";

export const metadata = {
  title: "Fitness Trainers",
  description: "Find qualified fitness trainers and coaches in your area",
};

async function getFitnessTrainers() {
  const trainers = await db
    .select()
    .from(trainer)
    .where(and(eq(trainer.isPublic, true), eq(trainer.isActive, true)));

  return trainers.filter(
    (t) => t.sports && Array.isArray(t.sports) && t.sports.includes("fitness")
  );
}

export default async function FitnessPage() {
  const trainers = await getFitnessTrainers();

  const filterOptions = {
    ageGroups: SUPPORTED_AGE_GROUPS,
    genders: ["male", "female", "all"],
    trainingTypes: ["individual", "group", "both"],
  };

  return (
    <PageLayout
      title="Fitness Trainers"
      description="Find qualified fitness trainers and coaches"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Fitness" },
      ]}
    >
      <div className="space-y-6">
        {trainers.length > 0 ? (
          <>
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-semibold">Trainers</h2>
              <Badge variant="secondary">{trainers.length}</Badge>
            </div>
            <div className="space-y-4">
              {trainers.map((t) => (
                <EntityCard
                  key={t.id}
                  avatarSrc={t.logoUrl}
                  avatarFallback={t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                  title={t.name}
                  subtitle={`${t.trainerType} trainer`}
                  description={t.description}
                  sections={[
                    {
                      title: "Details",
                      content: (
                        <div className="space-y-1">
                          <div>
                            Type:{" "}
                            {t.trainingType === "both"
                              ? "Individual & Group"
                              : t.trainingType || "Not specified"}
                          </div>
                          <div>Travel: {t.willingToTravel ? "Yes" : "No"}</div>
                        </div>
                      ),
                    },
                    {
                      title: "Serves",
                      content: (
                        <div className="space-y-1">
                          <div>Gender: {t.genderServed || "All"}</div>
                          {t.ageGroups && t.ageGroups.length > 0 && (
                            <div>Ages: {t.ageGroups.join(", ")}</div>
                          )}
                        </div>
                      ),
                    },
                    {
                      title: "Contact",
                      content: (
                        <div className="space-y-1">
                          {t.contactEmail && <div>{t.contactEmail}</div>}
                          {t.contactPhone && <div>{t.contactPhone}</div>}
                          {!t.contactEmail && !t.contactPhone && (
                            <div>Not specified</div>
                          )}
                        </div>
                      ),
                    },
                    {
                      title: "Location",
                      content: t.primaryAddress || "Not specified",
                    },
                  ]}
                  actions={[
                    { label: "View Profile" },
                    ...(t.website
                      ? [
                          {
                            label: "Visit Website",
                            variant: "outline" as const,
                            href: t.website,
                          },
                        ]
                      : []),
                  ]}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No fitness trainers found</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}