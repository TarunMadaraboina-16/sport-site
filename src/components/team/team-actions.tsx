"use client";

import { useState } from "react";
import { deleteTeam } from "@/actions/team";
import { TeamType } from "@/db/schema";
import { EditTeamDialog } from "@/components/team/edit-team-dialog";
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

type TeamActionsProps = {
  team: TeamType;
}

export const TeamActions = (props: TeamActionsProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTeam(props.team.id);
    } catch (error) {
      console.error("Failed to delete team:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex gap-2 mt-auto">
      <EditTeamDialog team={props.team}>
        <button className="flex-1 text-sm px-3 py-1 rounded border hover:bg-muted">
          Edit
        </button>
      </EditTeamDialog>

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
            <AlertDialogTitle>Remove Team</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {props.team.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button onClick={handleDelete} variant="destructive">
              Remove Team
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};