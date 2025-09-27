"use client";

import { useState } from "react";
import { deleteTeam } from "@/actions/team";
import { TeamType } from "@/db/schema";
import { EditTeamDialog } from "@/components/team/edit-team-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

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
        <AlertDialogTrigger asChild>
          <button
            disabled={isDeleting}
            className="flex-1 text-sm px-3 py-1 rounded border border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground disabled:opacity-50"
          >
            {isDeleting ? "Removing..." : "Remove"}
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Team</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {props.team.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Remove Team
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};