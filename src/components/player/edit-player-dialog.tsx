"use client";

import { useState, useEffect } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updatePlayer } from "@/actions/player";
import { PlayerType } from "@/db/schema";

type EditPlayerDialogProps = {
  player: PlayerType;
  children: React.ReactNode;
}

export const EditPlayerDialog = (props: EditPlayerDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    customGender: "",
    primarySport: "",
  });

  console.log("EditPlayerDialog formData:", formData);

  useEffect(() => {
    if (open) {
      setFormData({
        firstName: props.player.firstName,
        lastName: props.player.lastName || "",
        age: props.player.age.toString(),
        gender: ["male", "female"].includes(props.player.gender) ? props.player.gender : "other",
        customGender: !["male", "female"].includes(props.player.gender) ? props.player.gender : "",
        primarySport: props.player.primarySport || "",
      });
    }
  }, [open, props.player]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updatePlayer({
        playerId: props.player.id,
        firstName: formData.firstName,
        lastName: formData.lastName || undefined,
        age: parseInt(formData.age),
        gender: formData.gender as "male" | "female" | "other",
        customGender: formData.customGender || undefined,
        primarySport: formData.primarySport || undefined,
      });
      setOpen(false);
    } catch (error) {
      console.error("Failed to update player:", error);
    }
  };

  const sports = ["Soccer"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={props.children as React.ReactElement<Record<string, unknown>>} />
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Player</DialogTitle>
            <DialogDescription>
              Update player information for {props.player.firstName}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid items-center gap-2">
              <Label htmlFor="firstName">
                First Name *
              </Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </div>
            <div className="grid items-center gap-2">
              <Label htmlFor="lastName">
                Last Name
              </Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </div>
            <div className="grid items-center gap-2">
              <Label htmlFor="age">
                Age *
              </Label>
              <Input
                id="age"
                type="number"
                min="3"
                max="18"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
            </div>
            <div className="grid items-center gap-2">
              <Label htmlFor="gender">
                Gender *
              </Label>
              <div className="flex gap-2">
                <Select
                  value={formData.gender}
                  onValueChange={(value) => {
                    console.log("Gender selected:", value);
                    setFormData({ ...formData, gender: value, customGender: "" });
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  value={formData.customGender}
                  onChange={(e) => setFormData({ ...formData, customGender: e.target.value })}
                  placeholder="Specify gender"
                  disabled={formData.gender !== "other"}
                  className="w-full"
                />
              </div>
            </div>
            <div className="grid items-center gap-2">
              <Label htmlFor="primarySport">
                Primary Sport
              </Label>
              <Select
                value={formData.primarySport}
                onValueChange={(value) => {
                  console.log("Primary sport selected:", value);
                  setFormData({ ...formData, primarySport: value });
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select primary sport" />
                </SelectTrigger>
                <SelectContent>
                  {sports.map((sport) => (
                    <SelectItem key={sport} value={sport.toLowerCase()}>
                      {sport}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Update Player</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};