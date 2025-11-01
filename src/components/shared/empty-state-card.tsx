import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

type EmptyStateCardProps = {
  message: string;
  action: ReactNode;
};

export const EmptyStateCard = (props: EmptyStateCardProps) => {
  return (
    <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px]">
      <div className="text-center">
        <p className="text-muted-foreground mb-4">{props.message}</p>
        {props.action}
      </div>
    </Card>
  );
};
