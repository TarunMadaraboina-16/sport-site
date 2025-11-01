"use client";

import { deleteTournament } from "@/actions/tournament";
import { TournamentType } from "@/db/schema";
import { EditTournamentDialog } from "@/components/tournament/edit-tournament-dialog";
import { EntityActions } from "@/components/shared/entity-actions";
import { Button } from "@/components/ui/button";

type TournamentActionsProps = {
  tournament: TournamentType;
}

export const TournamentActions = (props: TournamentActionsProps) => {
  return (
    <EntityActions
      entityId={props.tournament.id}
      entityName="Tournament"
      displayName={props.tournament.name}
      onDelete={deleteTournament}
      layout="compact"
      editDialog={
        <EditTournamentDialog tournament={props.tournament}>
          <Button variant="outline" size="sm" className="flex-1">
            Edit
          </Button>
        </EditTournamentDialog>
      }
    />
  );
};
