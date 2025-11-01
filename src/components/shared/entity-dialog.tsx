"use client";

import { ReactNode, ReactElement, useState } from "react";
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
import { ScrollArea } from "@/components/ui/scroll-area";

type EntityDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  trigger?: ReactElement<Record<string, unknown>>;
  onSubmit: (e: React.FormEvent) => void | Promise<void>;
  submitLabel?: string;
  showReset?: boolean;
  onReset?: () => void;
  children: ReactNode;
};

export const EntityDialog = (props: EntityDialogProps) => {
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      {props.trigger && <DialogTrigger render={props.trigger as ReactElement<Record<string, unknown>>} />}
      <DialogContent className="sm:max-w-[600px] flex flex-col max-h-[90vh]">
        <form onSubmit={props.onSubmit} className="flex flex-col overflow-hidden">
          <DialogHeader className="flex-shrink-0">
            <DialogTitle>{props.title}</DialogTitle>
            {props.description && (
              <DialogDescription>{props.description}</DialogDescription>
            )}
          </DialogHeader>
          <ScrollArea className="flex-1 overflow-auto" orientation="vertical">
            <fieldset disabled={resetDialogOpen} className="grid gap-4 py-4 pr-6">
              {props.children}
            </fieldset>
          </ScrollArea>
          <DialogFooter className="flex-shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => props.onOpenChange(false)}
            >
              Cancel
            </Button>
            {props.showReset !== false && props.onReset && (
              <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
                <AlertDialogTrigger
                  render={
                    <Button type="button" variant="destructive">
                      Reset
                    </Button>
                  }
                />
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset Form</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to reset all changes? This will restore the original values.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogClose
                      render={<Button variant="outline">Cancel</Button>}
                    />
                    <AlertDialogClose
                      render={<Button variant="destructive" onClick={props.onReset}>Reset</Button>}
                    />
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
            <Button type="submit">{props.submitLabel || "Submit"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
