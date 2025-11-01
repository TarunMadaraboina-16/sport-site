"use client";

import { deleteTeam } from "@/actions/team";
import { TeamType } from "@/db/schema";
import { EditTeamDialog } from "@/components/team/edit-team-dialog";
import { EntityActions } from "@/components/shared/entity-actions";
import { Button } from "@/components/ui/button";

type TeamActionsProps = {
  team: TeamType;
}

export const TeamActions = (props: TeamActionsProps) => {
  return (
    <EntityActions
      entityId={props.team.id}
      entityName="Team"
      displayName={props.team.name}
      onDelete={deleteTeam}
      layout="compact"
      editDialog={
        <EditTeamDialog team={props.team}>
          <Button variant="outline" size="sm" className="flex-1">
            Edit
          </Button>
        </EditTeamDialog>
      }
    />
  );
};