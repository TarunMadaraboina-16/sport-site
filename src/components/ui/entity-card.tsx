import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ReactNode } from "react";

type EntityCardProps = {
  avatarSrc?: string | null;
  avatarFallback: string;
  title: string;
  subtitle?: string;
  description?: string | null;
  sections: {
    title: string;
    content: ReactNode;
  }[];
  actions?: {
    label: string;
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive";
    href?: string;
    onClick?: () => void;
  }[];
};

export const EntityCard = (props: EntityCardProps) => {
  return (
    <Card className="w-full hover:shadow-md transition-shadow p-6">
      <div className="grid grid-cols-[1fr_auto] gap-6">
        <div className="space-y-6">
          <div className="flex gap-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={props.avatarSrc || undefined} alt={props.title} />
              <AvatarFallback className="text-xs">{props.avatarFallback}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold">{props.title}</h3>
              {props.subtitle && (
                <p className="text-sm text-muted-foreground">{props.subtitle}</p>
              )}
              {props.description && (
                <p className="text-sm text-muted-foreground mt-1">{props.description}</p>
              )}
            </div>
          </div>

          <div className={`grid grid-cols-2 ${props.sections.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'} gap-6`}>
            {props.sections.map((section, index) => (
              <div key={index}>
                <h4 className="font-medium text-sm mb-2">{section.title}</h4>
                <div className="text-sm text-muted-foreground">{section.content}</div>
              </div>
            ))}
          </div>
        </div>

        {props.actions && props.actions.length > 0 && (
          <div className="flex flex-col gap-2 self-center">
            {props.actions.map((action, index) => {
              if (action.href) {
                return (
                  <Button
                    key={index}
                    variant={action.variant || "default"}
                    size="sm"
                    render={<Link href={action.href} target="_blank" rel="noopener noreferrer" />}
                  >
                    {action.label}
                  </Button>
                );
              }
              return (
                <Button
                  key={index}
                  variant={action.variant || "default"}
                  size="sm"
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
};