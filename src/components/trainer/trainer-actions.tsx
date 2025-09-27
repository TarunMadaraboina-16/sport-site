"use client";

import { useState } from "react";
import { deleteTrainer } from "@/actions/trainer";
import { TrainerType } from "@/db/schema";
import { EditTrainerDialog } from "@/components/trainer/edit-trainer-dialog";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type TrainerActionsProps = {
  trainer: TrainerType;
}

export const TrainerActions = (props: TrainerActionsProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTrainer(props.trainer.id);
    } catch (error) {
      console.error("Failed to delete trainer:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex gap-2 mt-auto">
      <EditTrainerDialog trainer={props.trainer}>
        <button className="flex-1 text-sm px-3 py-1 rounded border hover:bg-muted">
          Edit
        </button>
      </EditTrainerDialog>

      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              disabled={isDeleting}
              variant="outline"
              className="flex-1 text-sm border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              {isDeleting ? "Removing..." : "Remove"}
            </Button>
          }
        />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Trainer</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {props.trainer.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button onClick={handleDelete} variant="destructive">
              Remove Trainer
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};