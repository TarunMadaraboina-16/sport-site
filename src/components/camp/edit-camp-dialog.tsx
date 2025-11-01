"use client";

import { useState, useEffect } from "react";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect, FormTextarea, ContactFields } from "@/components/shared/form-fields";
import { updateCamp } from "@/actions/camp";
import { SUPPORTED_AGE_GROUPS } from "@/lib/utils/age-groups";
import type { camp } from "@/db/schema";

type EditCampDialogProps = {
  camp: typeof camp.$inferSelect;
  children: React.ReactNode;
};

export const EditCampDialog = (props: EditCampDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    sport: "",
    logoUrl: "",
    location: "",
    ageGroup: "",
    gender: "",
    skillLevel: "",
    startDate: "",
    endDate: "",
    schedule: "",
    maxParticipants: "",
    registrationFee: "",
    registrationDeadline: "",
    registrationUrl: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    requirements: "",
  });

  useEffect(() => {
    if (open) {
      setFormData({
        name: props.camp.name,
        description: props.camp.description || "",
        sport: props.camp.sport,
        logoUrl: props.camp.logoUrl || "",
        location: props.camp.location || "",
        ageGroup: props.camp.ageGroup || "",
        gender: props.camp.gender || "",
        skillLevel: props.camp.skillLevel || "",
        startDate: props.camp.startDate || "",
        endDate: props.camp.endDate || "",
        schedule: props.camp.schedule || "",
        maxParticipants: props.camp.maxParticipants?.toString() || "",
        registrationFee: props.camp.registrationFee ? (props.camp.registrationFee / 100).toString() : "",
        registrationDeadline: props.camp.registrationDeadline || "",
        registrationUrl: props.camp.registrationUrl || "",
        contactEmail: props.camp.contactEmail || "",
        contactPhone: props.camp.contactPhone || "",
        website: props.camp.website || "",
        requirements: props.camp.requirements || "",
      });
    }
  }, [open, props.camp]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateCamp(props.camp.id, {
        name: formData.name,
        description: formData.description || undefined,
        sport: formData.sport,
        logoUrl: formData.logoUrl || undefined,
        location: formData.location || undefined,
        ageGroup: formData.ageGroup || undefined,
        gender: formData.gender as "male" | "female" | "coed" || undefined,
        skillLevel: formData.skillLevel || undefined,
        startDate: formData.startDate || undefined,
        endDate: formData.endDate || undefined,
        schedule: formData.schedule || undefined,
        maxParticipants: formData.maxParticipants ? parseInt(formData.maxParticipants) : undefined,
        registrationFee: formData.registrationFee ? parseInt(formData.registrationFee) * 100 : undefined,
        registrationDeadline: formData.registrationDeadline || undefined,
        registrationUrl: formData.registrationUrl || undefined,
        contactEmail: formData.contactEmail || undefined,
        contactPhone: formData.contactPhone || undefined,
        website: formData.website || undefined,
        requirements: formData.requirements || undefined,
      });
      setOpen(false);
    } catch (error) {
      console.error("Failed to update camp:", error);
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

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Edit Camp"
      description={`Update information for ${props.camp.name}`}
      submitLabel="Update Camp"
      onSubmit={handleSubmit}
      trigger={props.children}
    >
      <FormField
        id="name"
        label="Camp Name"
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
        id="schedule"
        label="Schedule"
        value={formData.schedule}
        onChange={(val) => setFormData({ ...formData, schedule: val })}
        placeholder="e.g., Mon-Fri, 9am-12pm"
      />
      <FormField
        id="maxParticipants"
        label="Max Participants"
        type="number"
        value={formData.maxParticipants}
        onChange={(val) => setFormData({ ...formData, maxParticipants: val })}
      />
      <FormField
        id="registrationFee"
        label="Registration Fee ($)"
        type="number"
        value={formData.registrationFee}
        onChange={(val) => setFormData({ ...formData, registrationFee: val })}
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
