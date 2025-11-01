"use client";

import { deleteTrainer } from "@/actions/trainer";
import { TrainerType } from "@/db/schema";
import { EditTrainerDialog } from "@/components/trainer/edit-trainer-dialog";
import { EntityActions } from "@/components/shared/entity-actions";
import { Button } from "@/components/ui/button";

type TrainerActionsProps = {
  trainer: TrainerType;
}

export const TrainerActions = (props: TrainerActionsProps) => {
  return (
    <EntityActions
      entityId={props.trainer.id}
      entityName="Trainer"
      displayName={props.trainer.name}
      onDelete={deleteTrainer}
      layout="compact"
      editDialog={
        <EditTrainerDialog trainer={props.trainer}>
          <Button variant="outline" size="sm" className="flex-1">
            Edit
          </Button>
        </EditTrainerDialog>
      }
    />
  );
};