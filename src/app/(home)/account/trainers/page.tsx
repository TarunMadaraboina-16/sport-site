import { Card } from "@/components/ui/card";
import { PageLayout } from "@/components/layout/page-layout";
import { getMe } from "@/actions/user";
import { getTrainers } from "@/actions/trainer";
import { redirect } from "next/navigation";
import { AddTrainerDialog } from "@/components/trainer/add-trainer-dialog";
import { TrainerActions } from "@/components/trainer/trainer-actions";
import { AccountEntityCard } from "@/components/ui/account-entity-card";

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
              <AccountEntityCard
                key={trainer.id}
                avatarSrc={trainer.logoUrl}
                avatarFallback={trainer.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                title={trainer.name}
                subtitle={`${trainer.trainerType} trainer`}
                details={[
                  { value: `${trainer.trainingLocation} • ${trainer.trainingType}` },
                  ...(trainer.sports ? [{ value: trainer.sports.join(", ") }] : []),
                  ...(trainer.genderServed ? [{ value: trainer.genderServed }] : [])
                ]}
                actions={<TrainerActions trainer={trainer} />}
              />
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