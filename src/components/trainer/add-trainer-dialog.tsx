"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect, FormTextarea } from "@/components/shared/form-fields";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { createTrainer } from "@/actions/trainer";
import { SUPPORTED_AGE_GROUPS } from "@/lib/utils/age-groups";
import { useFormData } from "@/hooks/useFormData";

type AddTrainerDialogProps = {
  variant?: "default" | "outline";
}

export const AddTrainerDialog = (props: AddTrainerDialogProps) => {
  const [open, setOpen] = useState(false);
  const { formData, updateField, setFormData, resetForm } = useFormData({
    name: "",
    description: "",
    logoUrl: "",
    primaryAddress: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    trainerType: "independent",
    trainingLocation: "outdoor",
    trainingType: "individual",
    willingToTravel: "false",
    genderServed: "",
    sports: "soccer",
    ageGroups: [] as string[],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTrainer({
        name: formData.name,
        description: formData.description || undefined,
        logoUrl: formData.logoUrl || undefined,
        primaryAddress: formData.primaryAddress || undefined,
        contactEmail: formData.contactEmail || undefined,
        contactPhone: formData.contactPhone || undefined,
        website: formData.website || undefined,
        trainerType: formData.trainerType as "independent" | "business",
        trainingLocation: formData.trainingLocation as "indoor" | "outdoor" | "both",
        trainingType: formData.trainingType as "individual" | "group" | "both",
        willingToTravel: formData.willingToTravel === "true",
        genderServed: formData.genderServed as "male" | "female" | "both" || undefined,
        sports: [formData.sports],
        ageGroups: formData.ageGroups.length > 0 ? formData.ageGroups : undefined,
      });
      setOpen(false);
      resetForm();
    } catch (error) {
      console.error("Failed to create trainer:", error);
    }
  };

  const sports = ["Soccer"];
  const ageGroupOptions = [...SUPPORTED_AGE_GROUPS, "Adult"];

  const handleArrayFieldChange = (field: string, value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }));
  };

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Add New Trainer Profile"
      description="Create a trainer profile to offer your training services."
      submitLabel="Add Trainer"
      onSubmit={handleSubmit}
      onReset={resetForm}
      trigger={<Button variant={props.variant || "default"}>Add Trainer</Button>}
    >
      <FormField
        id="name"
        label="Name/Organization"
        value={formData.name}
        onChange={updateField('name')}
        required
      />
      <FormTextarea
        id="description"
        label="Description"
        value={formData.description}
        onChange={updateField('description')}
        placeholder="Describe your training approach and experience"
      />
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="trainerType"
          label="Trainer Type"
          value={formData.trainerType}
          onChange={updateField('trainerType')}
          options={[
            { value: "independent", label: "Independent" },
            { value: "business", label: "Business" },
          ]}
        />
        <FormField
          id="logoUrl"
          label="Logo/Photo URL"
          value={formData.logoUrl}
          onChange={updateField('logoUrl')}
          placeholder="https://example.com/logo.png"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="trainingLocation"
          label="Training Location"
          value={formData.trainingLocation}
          onChange={updateField('trainingLocation')}
          options={[
            { value: "indoor", label: "Indoor" },
            { value: "outdoor", label: "Outdoor" },
            { value: "both", label: "Both" },
          ]}
        />
        <FormSelect
          id="trainingType"
          label="Training Type"
          value={formData.trainingType}
          onChange={updateField('trainingType')}
          options={[
            { value: "individual", label: "Individual" },
            { value: "group", label: "Group" },
            { value: "both", label: "Both" },
          ]}
        />
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox
          id="willingToTravel"
          checked={formData.willingToTravel === "true"}
          onCheckedChange={(checked) => updateField('willingToTravel')(checked ? "true" : "false")}
        />
        <Label htmlFor="willingToTravel">Willing to travel to client location</Label>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="genderServed"
          label="Gender Served"
          value={formData.genderServed}
          onChange={updateField('genderServed')}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
            { value: "both", label: "Both" },
          ]}
        />
        <FormSelect
          id="sport"
          label="Sports"
          value={formData.sports}
          onChange={updateField('sports')}
          options={sports.map((sport) => ({ value: sport.toLowerCase(), label: sport }))}
        />
      </div>
      <div className="grid items-center gap-2">
        <Label>Age Groups</Label>
        <div className="grid grid-cols-4 gap-2">
          {ageGroupOptions.map((age) => (
            <div key={age} className="flex items-center space-x-2">
              <Checkbox
                id={`age-${age}`}
                checked={formData.ageGroups.includes(age)}
                onCheckedChange={(checked) => handleArrayFieldChange('ageGroups', age, !!checked)}
              />
              <Label htmlFor={`age-${age}`} className="text-sm">{age}</Label>
            </div>
          ))}
        </div>
      </div>
      <FormField
        id="primaryAddress"
        label="Primary Address"
        value={formData.primaryAddress}
        onChange={updateField('primaryAddress')}
        placeholder="Street Address, City, State"
      />
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="contactEmail"
          label="Contact Email"
          type="email"
          value={formData.contactEmail}
          onChange={updateField('contactEmail')}
        />
        <FormField
          id="contactPhone"
          label="Contact Phone"
          value={formData.contactPhone}
          onChange={updateField('contactPhone')}
        />
      </div>
      <FormField
        id="website"
        label="Website"
        value={formData.website}
        onChange={updateField('website')}
        placeholder="https://example.com"
      />
    </EntityDialog>
  );
};
