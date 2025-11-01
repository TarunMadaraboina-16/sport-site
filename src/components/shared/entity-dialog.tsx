"use client";

import { ReactNode, ReactElement, JSXElementConstructor } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type EntityDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  trigger?: ReactElement<Record<string, unknown>, string | JSXElementConstructor<any>>;
  onSubmit: (e: React.FormEvent) => void | Promise<void>;
  submitLabel?: string;
  children: ReactNode;
};

export const EntityDialog = (props: EntityDialogProps) => {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      {props.trigger && <DialogTrigger render={props.trigger} />}
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={props.onSubmit}>
          <DialogHeader>
            <DialogTitle>{props.title}</DialogTitle>
            {props.description && (
              <DialogDescription>{props.description}</DialogDescription>
            )}
          </DialogHeader>
          <div className="grid gap-4 py-4">{props.children}</div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => props.onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">{props.submitLabel || "Submit"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
