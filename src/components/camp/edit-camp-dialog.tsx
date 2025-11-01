"use client";

import { useState, useEffect } from "react";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect, FormTextarea, ContactFields } from "@/components/shared/form-fields";
import { updateCamp } from "@/actions/camp";
import { AGE_GROUPS, GENDERS, SKILL_LEVELS, SPORTS } from "@/lib/constants/form-options";
import { useFormData } from "@/hooks/useFormData";
import type { camp } from "@/db/schema";

type EditCampDialogProps = {
  camp: typeof camp.$inferSelect;
  children: React.ReactElement<Record<string, unknown>>;
};

export const EditCampDialog = (props: EditCampDialogProps) => {
  const [open, setOpen] = useState(false);
  const { formData, updateField, setFormData } = useFormData({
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
  }, [open, props.camp, setFormData]);

  const handleReset = () => {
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
  };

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

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Edit Camp"
      description={`Update information for ${props.camp.name}`}
      submitLabel="Update Camp"
      onSubmit={handleSubmit}
      onReset={handleReset}
      trigger={props.children}
    >
      <FormField
        id="name"
        label="Camp Name"
        value={formData.name}
        onChange={updateField('name')}
        required
      />
      <FormTextarea
        id="description"
        label="Description"
        value={formData.description}
        onChange={updateField('description')}
      />
      <FormTextarea
        id="requirements"
        label="Requirements"
        value={formData.requirements}
        onChange={updateField('requirements')}
      />
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="sport"
          label="Sport"
          value={formData.sport}
          onChange={updateField('sport')}
          options={SPORTS.map((s) => ({ value: s.toLowerCase(), label: s }))}
        />
        <FormField
          id="location"
          label="Location"
          value={formData.location}
          onChange={updateField('location')}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="ageGroup"
          label="Age Group"
          value={formData.ageGroup}
          onChange={updateField('ageGroup')}
          options={AGE_GROUPS.map((age) => ({ value: age, label: age }))}
        />
        <FormSelect
          id="gender"
          label="Gender"
          value={formData.gender}
          onChange={updateField('gender')}
          options={GENDERS}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="skillLevel"
          label="Skill Level"
          value={formData.skillLevel}
          onChange={updateField('skillLevel')}
          options={SKILL_LEVELS.map((s) => ({ value: s, label: s }))}
        />
        <FormField
          id="maxParticipants"
          label="Max Participants"
          type="number"
          value={formData.maxParticipants}
          onChange={updateField('maxParticipants')}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="startDate"
          label="Start Date"
          type="date"
          value={formData.startDate}
          onChange={updateField('startDate')}
        />
        <FormField
          id="endDate"
          label="End Date"
          type="date"
          value={formData.endDate}
          onChange={updateField('endDate')}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="registrationFee"
          label="Registration Fee ($)"
          type="number"
          value={formData.registrationFee}
          onChange={updateField('registrationFee')}
        />
        <FormField
          id="registrationDeadline"
          label="Registration Deadline"
          type="date"
          value={formData.registrationDeadline}
          onChange={updateField('registrationDeadline')}
        />
      </div>
      <FormField
        id="schedule"
        label="Schedule"
        value={formData.schedule}
        onChange={updateField('schedule')}
        placeholder="e.g., Mon-Fri, 9am-12pm"
      />
      <FormField
        id="registrationUrl"
        label="Registration URL"
        value={formData.registrationUrl}
        onChange={updateField('registrationUrl')}
        placeholder="https://example.com/register"
      />
      <ContactFields
        email={formData.contactEmail}
        phone={formData.contactPhone}
        website={formData.website}
        onEmailChange={updateField('contactEmail')}
        onPhoneChange={updateField('contactPhone')}
        onWebsiteChange={updateField('website')}
      />
    </EntityDialog>
  );
};
