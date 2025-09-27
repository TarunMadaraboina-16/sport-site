import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getTrainers } from "@/actions/trainer";
import { redirect } from "next/navigation";
import { AddTrainerDialog } from "@/components/trainer/add-trainer-dialog";
import { TrainerActions } from "@/components/trainer/trainer-actions";
import Image from "next/image";

export default async function TrainersPage() {
  const me = await getMe();

  if (!me) {
    redirect("/signin");
  }

  const trainers = await getTrainers();

  return (
    <PageLayout
      title="My Trainers"
      description="Manage your trainer profiles and service offerings"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account" },
        { label: "Trainers" }
      ]}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {trainers.length === 0 ? (
          <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">No trainer profiles added yet</p>
              <AddTrainerDialog variant="outline" />
            </div>
          </Card>
        ) : (
          <>
            {trainers.map((trainer) => (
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
                        <div className="capitalize">{trainer.trainerType}</div>
                        <div className="capitalize">{trainer.trainingLocation} • {trainer.trainingType}</div>
                        {trainer.sports && <div>{trainer.sports.join(", ")}</div>}
                        {trainer.genderServed && <div className="capitalize">{trainer.genderServed}</div>}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-end pt-2">
                  <TrainerActions trainer={trainer} />
                </CardContent>
              </Card>
            ))}
            <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
              <div className="text-center">
                <AddTrainerDialog variant="outline" />
              </div>
            </Card>
          </>
        )}
      </div>
    </PageLayout>
  );
}