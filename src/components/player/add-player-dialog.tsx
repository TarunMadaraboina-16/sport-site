"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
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
import { createPlayer } from "@/actions/player";
import { SPORTS } from "@/lib/constants/form-options";
import { useFormData } from "@/hooks/useFormData";

type AddPlayerDialogProps = {
  variant?: "default" | "outline";
}

export const AddPlayerDialog = (props: AddPlayerDialogProps) => {
  const [open, setOpen] = useState(false);
  const { formData, updateField, setField, resetForm } = useFormData({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    customGender: "",
    primarySport: "",
  });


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
      resetForm();
    } catch (error) {
      console.error("Failed to create player:", error);
    }
  };

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Add New Player"
      description="Add a child or player to your account to manage their sports activities."
      submitLabel="Add Player"
      onSubmit={handleSubmit}
      onReset={resetForm}
      trigger={<Button variant={props.variant || "default"}>Add Player</Button>}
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