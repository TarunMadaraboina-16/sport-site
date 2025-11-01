"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect, FormTextarea, ContactFields } from "@/components/shared/form-fields";
import { createTournament } from "@/actions/tournament";
import { SUPPORTED_AGE_GROUPS } from "@/lib/utils/age-groups";

type AddTournamentDialogProps = {
  variant?: "default" | "outline";
};

export const AddTournamentDialog = (props: AddTournamentDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    sport: "soccer",
    logoUrl: "",
    location: "",
    ageGroup: "",
    gender: "",
    skillLevel: "",
    format: "",
    startDate: "",
    endDate: "",
    maxTeams: "",
    entryFee: "",
    registrationDeadline: "",
    registrationUrl: "",
    prizeInfo: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    requirements: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTournament({
        name: formData.name,
        description: formData.description || undefined,
        sport: formData.sport,
        logoUrl: formData.logoUrl || undefined,
        location: formData.location || undefined,
        ageGroup: formData.ageGroup || undefined,
        gender: formData.gender as "male" | "female" | "coed" || undefined,
        skillLevel: formData.skillLevel || undefined,
        format: formData.format || undefined,
        startDate: formData.startDate || undefined,
        endDate: formData.endDate || undefined,
        maxTeams: formData.maxTeams ? parseInt(formData.maxTeams) : undefined,
        entryFee: formData.entryFee ? parseInt(formData.entryFee) * 100 : undefined,
        registrationDeadline: formData.registrationDeadline || undefined,
        registrationUrl: formData.registrationUrl || undefined,
        prizeInfo: formData.prizeInfo || undefined,
        contactEmail: formData.contactEmail || undefined,
        contactPhone: formData.contactPhone || undefined,
        website: formData.website || undefined,
        requirements: formData.requirements || undefined,
      });
      setOpen(false);
      setFormData({
        name: "",
        description: "",
        sport: "soccer",
        logoUrl: "",
        location: "",
        ageGroup: "",
        gender: "",
        skillLevel: "",
        format: "",
        startDate: "",
        endDate: "",
        maxTeams: "",
        entryFee: "",
        registrationDeadline: "",
        registrationUrl: "",
        prizeInfo: "",
        contactEmail: "",
        contactPhone: "",
        website: "",
        requirements: "",
      });
    } catch (error) {
      console.error("Failed to create tournament:", error);
    }
  };

  const sports = ["Soccer"];
  const genders = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "coed", label: "Coed" },
  ];
  const skillLevels = [
    { value: "Beginner", label: "Beginner" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Advanced", label: "Advanced" },
    { value: "All Levels", label: "All Levels" },
  ];
  const formats = [
    { value: "Single Elimination", label: "Single Elimination" },
    { value: "Double Elimination", label: "Double Elimination" },
    { value: "Round Robin", label: "Round Robin" },
    { value: "Bracket", label: "Bracket" },
  ];

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Add New Tournament"
      description="Create a new tournament listing"
      submitLabel="Add Tournament"
      onSubmit={handleSubmit}
      trigger={<Button variant={props.variant || "default"}>Add Tournament</Button>}
    >
      <FormField
        id="name"
        label="Tournament Name"
        value={formData.name}
        onChange={(val) => setFormData({ ...formData, name: val })}
        required
      />
      <FormTextarea
        id="description"
        label="Description"
        value={formData.description}
        onChange={(val) => setFormData({ ...formData, description: val })}
      />
      <FormSelect
        id="sport"
        label="Sport"
        value={formData.sport}
        onChange={(val) => setFormData({ ...formData, sport: val })}
        options={sports.map((s) => ({ value: s.toLowerCase(), label: s }))}
      />
      <FormField
        id="location"
        label="Location"
        value={formData.location}
        onChange={(val) => setFormData({ ...formData, location: val })}
      />
      <FormSelect
        id="ageGroup"
        label="Age Group"
        value={formData.ageGroup}
        onChange={(val) => setFormData({ ...formData, ageGroup: val })}
        options={SUPPORTED_AGE_GROUPS.map((age) => ({ value: age, label: age }))}
      />
      <FormSelect
        id="gender"
        label="Gender"
        value={formData.gender}
        onChange={(val) => setFormData({ ...formData, gender: val })}
        options={genders}
      />
      <FormSelect
        id="skillLevel"
        label="Skill Level"
        value={formData.skillLevel}
        onChange={(val) => setFormData({ ...formData, skillLevel: val })}
        options={skillLevels}
      />
      <FormSelect
        id="format"
        label="Format"
        value={formData.format}
        onChange={(val) => setFormData({ ...formData, format: val })}
        options={formats}
      />
      <FormField
        id="startDate"
        label="Start Date"
        type="date"
        value={formData.startDate}
        onChange={(val) => setFormData({ ...formData, startDate: val })}
      />
      <FormField
        id="endDate"
        label="End Date"
        type="date"
        value={formData.endDate}
        onChange={(val) => setFormData({ ...formData, endDate: val })}
      />
      <FormField
        id="maxTeams"
        label="Max Teams"
        type="number"
        value={formData.maxTeams}
        onChange={(val) => setFormData({ ...formData, maxTeams: val })}
      />
      <FormField
        id="entryFee"
        label="Entry Fee ($)"
        type="number"
        value={formData.entryFee}
        onChange={(val) => setFormData({ ...formData, entryFee: val })}
      />
      <FormField
        id="registrationDeadline"
        label="Registration Deadline"
        type="date"
        value={formData.registrationDeadline}
        onChange={(val) => setFormData({ ...formData, registrationDeadline: val })}
      />
      <FormField
        id="registrationUrl"
        label="Registration URL"
        value={formData.registrationUrl}
        onChange={(val) => setFormData({ ...formData, registrationUrl: val })}
        placeholder="https://example.com/register"
      />
      <FormTextarea
        id="prizeInfo"
        label="Prize Information"
        value={formData.prizeInfo}
        onChange={(val) => setFormData({ ...formData, prizeInfo: val })}
      />
      <ContactFields
        email={formData.contactEmail}
        phone={formData.contactPhone}
        website={formData.website}
        onEmailChange={(val) => setFormData({ ...formData, contactEmail: val })}
        onPhoneChange={(val) => setFormData({ ...formData, contactPhone: val })}
        onWebsiteChange={(val) => setFormData({ ...formData, website: val })}
      />
      <FormTextarea
        id="requirements"
        label="Requirements"
        value={formData.requirements}
        onChange={(val) => setFormData({ ...formData, requirements: val })}
      />
    </EntityDialog>
  );
};
