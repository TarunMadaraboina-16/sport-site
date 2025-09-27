"use client";

import { useState } from "react";
import { deletePlayer } from "@/actions/player";
import { PlayerType } from "@/db/schema";
import { EditPlayerDialog } from "@/components/player/edit-player-dialog";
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

type PlayerActionsProps = {
  player: PlayerType;
}

export const PlayerActions = (props: PlayerActionsProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deletePlayer(props.player.id);
    } catch (error) {
      console.error("Failed to delete player:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex gap-2 mt-auto">
      <EditPlayerDialog player={props.player}>
        <button className="flex-1 text-sm px-3 py-1 rounded border hover:bg-muted">
          Edit
        </button>
      </EditPlayerDialog>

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
            <AlertDialogTitle>Remove Player</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {props.player.firstName} {props.player.lastName}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Remove Player
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};