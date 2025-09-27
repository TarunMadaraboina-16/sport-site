"use client";

import { useState } from "react";
import { deletePlayer } from "@/actions/player";
import { PlayerType } from "@/db/schema";
import { EditPlayerDialog } from "@/components/player/edit-player-dialog";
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
            <AlertDialogTitle>Remove Player</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {props.player.firstName} {props.player.lastName}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button onClick={handleDelete} variant="destructive">
              Remove Player
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};