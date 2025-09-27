import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ReactNode } from "react";

type AccountEntityCardProps = {
  avatarSrc?: string | null;
  avatarFallback: string;
  title: string;
  subtitle?: string;
  details: {
    label?: string;
    value: ReactNode;
  }[];
  actions?: ReactNode;
};

export const AccountEntityCard = (props: AccountEntityCardProps) => {
  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={props.avatarSrc || undefined} alt={props.title} />
            <AvatarFallback className="text-xs">{props.avatarFallback}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="text-lg font-semibold">{props.title}</h3>
            {props.subtitle && (
              <p className="text-sm text-muted-foreground">{props.subtitle}</p>
            )}
            <div className="space-y-1 text-sm text-muted-foreground mt-1">
              {props.details.map((detail, index) => (
                <div key={index} className="capitalize">
                  {detail.label && <span>{detail.label}: </span>}
                  {detail.value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      {props.actions && (
        <CardContent className="flex-1 flex flex-col justify-end pt-2">
          {props.actions}
        </CardContent>
      )}
    </Card>
  );
};