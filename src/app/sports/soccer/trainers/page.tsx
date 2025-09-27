import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getPublicTrainers } from "@/actions/trainer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const dynamic = 'force-dynamic';

export default async function SoccerTrainersPage() {
  const trainers = await getPublicTrainers("soccer");

  return (
    <PageLayout
      title="Soccer Trainers"
      description="Find qualified soccer trainers in your area"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Sports", href: "/sports" },
        { label: "Soccer", href: "/sports/soccer" },
        { label: "Trainers" }
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {trainers.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No trainers found</h3>
            <p className="text-muted-foreground mb-4">
              Be the first to add your trainer profile!
            </p>
            <Link href="/account/trainers">
              <Button>Add Your Trainer Profile</Button>
            </Link>
          </div>
        ) : (
          trainers.map((trainer) => (
            <Card key={trainer.id} className="flex flex-col">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  {trainer.logoUrl && (
                    <Image
                      src={trainer.logoUrl}
                      alt={`${trainer.name} logo`}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <CardTitle className="text-lg">{trainer.name}</CardTitle>
                    <CardDescription className="space-y-1">
                      <div className="capitalize text-primary font-medium">
                        {trainer.trainerType}
                      </div>
                      <div className="text-sm">
                        {trainer.trainingLocation} • {trainer.trainingType}
                      </div>
                      {trainer.genderServed && (
                        <div className="text-sm capitalize">
                          Serves: {trainer.genderServed}
                        </div>
                      )}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col pt-2">
                {trainer.description && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                    {trainer.description}
                  </p>
                )}

                {trainer.ageGroups && trainer.ageGroups.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium mb-1">Age Groups:</h4>
                    <div className="flex flex-wrap gap-1">
                      {trainer.ageGroups.map((age) => (
                        <span
                          key={age}
                          className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                        >
                          {age}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(trainer.individualPriceMin || trainer.groupPriceMin) && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium mb-1">Pricing:</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      {trainer.individualPriceMin && (
                        <div>
                          Individual: ${trainer.individualPriceMin / 100}
                          {trainer.individualPriceMax &&
                            trainer.individualPriceMax !== trainer.individualPriceMin &&
                            ` - $${trainer.individualPriceMax / 100}`
                          }/hr
                        </div>
                      )}
                      {trainer.groupPriceMin && (
                        <div>
                          Group: ${trainer.groupPriceMin / 100}
                          {trainer.groupPriceMax &&
                            trainer.groupPriceMax !== trainer.groupPriceMin &&
                            ` - $${trainer.groupPriceMax / 100}`
                          }/hr
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {trainer.willingToTravel && (
                  <div className="mb-3">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Will travel to you
                    </span>
                  </div>
                )}

                <div className="mt-auto pt-3 space-y-2">
                  {trainer.contactEmail && (
                    <Button
                      className="w-full"
                      render={
                        <a href={`mailto:${trainer.contactEmail}`}>
                          Contact Trainer
                        </a>
                      }
                    />
                  )}

                  <div className="flex justify-between text-xs text-muted-foreground">
                    {trainer.primaryAddress && (
                      <span>{trainer.primaryAddress}</span>
                    )}
                    {trainer.website && (
                      <a
                        href={trainer.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </PageLayout>
  );
}