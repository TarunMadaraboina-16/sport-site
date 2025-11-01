"use client";

import { deletePlayer } from "@/actions/player";
import { PlayerType } from "@/db/schema";
import { EditPlayerDialog } from "@/components/player/edit-player-dialog";
import { EntityActions } from "@/components/shared/entity-actions";
import { Button } from "@/components/ui/button";

type PlayerActionsProps = {
  player: PlayerType;
}

export const PlayerActions = (props: PlayerActionsProps) => {
  return (
    <EntityActions
      entityId={props.player.id}
      entityName="Player"
      displayName={`${props.player.firstName} ${props.player.lastName}`}
      onDelete={deletePlayer}
      layout="compact"
      editDialog={
        <EditPlayerDialog player={props.player}>
          <Button variant="outline" size="sm" className="flex-1">
            Edit
          </Button>
        </EditPlayerDialog>
      }
    />
  );
};