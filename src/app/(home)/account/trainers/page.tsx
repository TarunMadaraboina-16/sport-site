import { PageLayout } from "@/components/layout/page-layout";
import { hasSession } from "@/lib/auth";
import { getTrainers } from "@/actions/trainer";
import { headers } from "next/headers";
import { AddTrainerDialog } from "@/components/trainer/add-trainer-dialog";
import { TrainerActions } from "@/components/trainer/trainer-actions";
import { EntityCard } from "@/components/shared/entity-card";
import { EmptyStateCard } from "@/components/shared/empty-state-card";

export default async function TrainersPage() {
  await hasSession(await headers());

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
      <div className="grid gap-6 md:grid-cols-2">
        {trainers.length === 0 ? (
          <EmptyStateCard
            message="No trainer profiles added yet"
            action={<AddTrainerDialog variant="outline" />}
          />
        ) : (
          <>
            {trainers.map((trainer) => (
              <EntityCard
                key={trainer.id}
                avatarSrc={trainer.logoUrl}
                avatarFallback={trainer.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                title={trainer.name}
                subtitle={`${trainer.trainerType} trainer`}
                description={trainer.description}
                layout="account"
                sections={[
                  {
                    title: "Details",
                    content: (
                      <div className="space-y-1">
                        <div>Type: {trainer.trainingType === 'both' ? 'Individual & Group' : trainer.trainingType || 'Not specified'}</div>
                        <div>Travel: {trainer.willingToTravel ? 'Yes' : 'No'}</div>
                      </div>
                    )
                  },
                  {
                    title: "Serves",
                    content: (
                      <div className="space-y-1">
                        <div>Gender: {trainer.genderServed || 'All'}</div>
                        {trainer.ageGroups && trainer.ageGroups.length > 0 && (
                          <div>Ages: {trainer.ageGroups.join(', ')}</div>
                        )}
                      </div>
                    )
                  },
                  {
                    title: "Contact",
                    content: (
                      <div className="space-y-1">
                        {trainer.contactEmail && <div>{trainer.contactEmail}</div>}
                        {trainer.contactPhone && <div>{trainer.contactPhone}</div>}
                        {!trainer.contactEmail && !trainer.contactPhone && <div>Not specified</div>}
                      </div>
                    )
                  },
                  {
                    title: "Location",
                    content: trainer.primaryAddress || 'Not specified'
                  }
                ]}
                actions={<TrainerActions trainer={trainer} />}
              />
            ))}
            <EmptyStateCard action={<AddTrainerDialog variant="outline" />} message="" />
          </>
        )}
      </div>
    </PageLayout>
  );
}