"use client";

import { deleteCamp } from "@/actions/camp";
import { CampType } from "@/db/schema";
import { EditCampDialog } from "@/components/camp/edit-camp-dialog";
import { EntityActions } from "@/components/shared/entity-actions";
import { Button } from "@/components/ui/button";

type CampActionsProps = {
  camp: CampType;
}

export const CampActions = (props: CampActionsProps) => {
  return (
    <EntityActions
      entityId={props.camp.id}
      entityName="Camp"
      displayName={props.camp.name}
      onDelete={deleteCamp}
      layout="compact"
      editDialog={
        <EditCampDialog camp={props.camp}>
          <Button variant="outline" size="sm" className="flex-1">
            Edit
          </Button>
        </EditCampDialog>
      }
    />
  );
};
