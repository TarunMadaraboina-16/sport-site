"use client";

import { useState } from "react";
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
import { createPlayer } from "@/actions/player";

type AddPlayerDialogProps = {
  variant?: "default" | "outline";
}

export const AddPlayerDialog = (props: AddPlayerDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    customGender: "",
    primarySport: "",
  });

  console.log("AddPlayerDialog formData:", formData);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createPlayer({
        firstName: formData.firstName,
        lastName: formData.lastName || undefined,
        age: parseInt(formData.age),
        gender: formData.gender as "male" | "female" | "other",
        customGender: formData.customGender || undefined,
        primarySport: formData.primarySport || undefined,
      });
      setOpen(false);
      setFormData({
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
        customGender: "",
        primarySport: "",
      });
    } catch (error) {
      console.error("Failed to create player:", error);
    }
  };

  const sports = ["Soccer"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant={props.variant || "default"}>
            Add Player
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Player</DialogTitle>
            <DialogDescription>
              Add a child or player to your account to manage their sports activities.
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
            <Button type="submit">Add Player</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};