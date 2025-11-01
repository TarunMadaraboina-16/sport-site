"use client";

import { useState, useEffect } from "react";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect } from "@/components/shared/form-fields";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updatePlayer } from "@/actions/player";
import { PlayerType } from "@/db/schema";
import { SPORTS } from "@/lib/constants/form-options";
import { useFormData } from "@/hooks/useFormData";

type EditPlayerDialogProps = {
  player: PlayerType;
  children: React.ReactElement<Record<string, unknown>>;
}

export const EditPlayerDialog = (props: EditPlayerDialogProps) => {
  const [open, setOpen] = useState(false);
  const { formData, updateField, setField, setFormData } = useFormData({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    customGender: "",
    primarySport: "",
  });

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
  }, [open, props.player, setFormData]);

  const handleReset = () => {
    setFormData({
      firstName: props.player.firstName,
      lastName: props.player.lastName || "",
      age: props.player.age.toString(),
      gender: ["male", "female"].includes(props.player.gender) ? props.player.gender : "other",
      customGender: !["male", "female"].includes(props.player.gender) ? props.player.gender : "",
      primarySport: props.player.primarySport || "",
    });
  };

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

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Edit Player"
      description={`Update player information for ${props.player.firstName}.`}
      submitLabel="Update Player"
      onSubmit={handleSubmit}
      onReset={handleReset}
      trigger={props.children}
    >
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="firstName"
          label="First Name"
          value={formData.firstName}
          onChange={updateField('firstName')}
          required
        />
        <FormField
          id="lastName"
          label="Last Name"
          value={formData.lastName}
          onChange={updateField('lastName')}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="age"
          label="Age"
          type="number"
          value={formData.age}
          onChange={updateField('age')}
          required
        />
        <div className="space-y-2">
          <Label htmlFor="gender">
            Gender *
          </Label>
          <Select
            value={formData.gender}
            onValueChange={(value) => {
              setField('gender', value);
              setField('customGender', '');
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {formData.gender === "other" && (
        <FormField
          id="customGender"
          label="Specify Gender"
          value={formData.customGender}
          onChange={updateField('customGender')}
        />
      )}
      <FormSelect
        id="primarySport"
        label="Primary Sport"
        value={formData.primarySport}
        onChange={updateField('primarySport')}
        options={SPORTS.map((sport) => ({ value: sport.toLowerCase(), label: sport }))}
        placeholder="Select primary sport"
      />
    </EntityDialog>
  );
};