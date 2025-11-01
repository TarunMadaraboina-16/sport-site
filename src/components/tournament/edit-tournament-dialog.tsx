"use client";

import { useState, useEffect } from "react";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect, FormTextarea, ContactFields } from "@/components/shared/form-fields";
import { updateTournament } from "@/actions/tournament";
import { AGE_GROUPS, GENDERS, SKILL_LEVELS, SPORTS, TOURNAMENT_FORMATS } from "@/lib/constants/form-options";
import { useFormData } from "@/hooks/useFormData";
import type { tournament } from "@/db/schema";

type EditTournamentDialogProps = {
  tournament: typeof tournament.$inferSelect;
  children: React.ReactElement<Record<string, unknown>>;
};

export const EditTournamentDialog = (props: EditTournamentDialogProps) => {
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

  useEffect(() => {
    if (open) {
      setFormData({
        name: props.tournament.name,
        description: props.tournament.description || "",
        sport: props.tournament.sport,
        logoUrl: props.tournament.logoUrl || "",
        location: props.tournament.location || "",
        ageGroup: props.tournament.ageGroup || "",
        gender: props.tournament.gender || "",
        skillLevel: props.tournament.skillLevel || "",
        format: props.tournament.format || "",
        startDate: props.tournament.startDate || "",
        endDate: props.tournament.endDate || "",
        maxTeams: props.tournament.maxTeams?.toString() || "",
        entryFee: props.tournament.entryFee ? (props.tournament.entryFee / 100).toString() : "",
        registrationDeadline: props.tournament.registrationDeadline || "",
        registrationUrl: props.tournament.registrationUrl || "",
        prizeInfo: props.tournament.prizeInfo || "",
        contactEmail: props.tournament.contactEmail || "",
        contactPhone: props.tournament.contactPhone || "",
        website: props.tournament.website || "",
        requirements: props.tournament.requirements || "",
      });
    }
  }, [open, props.tournament, setFormData]);

  const handleReset = () => {
    setFormData({
      name: props.tournament.name,
      description: props.tournament.description || "",
      sport: props.tournament.sport,
      logoUrl: props.tournament.logoUrl || "",
      location: props.tournament.location || "",
      ageGroup: props.tournament.ageGroup || "",
      gender: props.tournament.gender || "",
      skillLevel: props.tournament.skillLevel || "",
      format: props.tournament.format || "",
      startDate: props.tournament.startDate || "",
      endDate: props.tournament.endDate || "",
      maxTeams: props.tournament.maxTeams?.toString() || "",
      entryFee: props.tournament.entryFee ? (props.tournament.entryFee / 100).toString() : "",
      registrationDeadline: props.tournament.registrationDeadline || "",
      registrationUrl: props.tournament.registrationUrl || "",
      prizeInfo: props.tournament.prizeInfo || "",
      contactEmail: props.tournament.contactEmail || "",
      contactPhone: props.tournament.contactPhone || "",
      website: props.tournament.website || "",
      requirements: props.tournament.requirements || "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateTournament(props.tournament.id, {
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
    } catch (error) {
      console.error("Failed to update tournament:", error);
    }
  };

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Edit Tournament"
      description={`Update information for ${props.tournament.name}`}
      submitLabel="Update Tournament"
      onSubmit={handleSubmit}
      onReset={handleReset}
      trigger={props.children}
    >
      <FormField
        id="name"
        label="Tournament Name"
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
        <FormSelect
          id="format"
          label="Format"
          value={formData.format}
          onChange={updateField('format')}
          options={TOURNAMENT_FORMATS}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="maxTeams"
          label="Max Teams"
          type="number"
          value={formData.maxTeams}
          onChange={updateField('maxTeams')}
        />
        <FormField
          id="entryFee"
          label="Entry Fee ($)"
          type="number"
          value={formData.entryFee}
          onChange={updateField('entryFee')}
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
      <FormField
        id="registrationDeadline"
        label="Registration Deadline"
        type="date"
        value={formData.registrationDeadline}
        onChange={updateField('registrationDeadline')}
      />
      <FormField
        id="registrationUrl"
        label="Registration URL"
        value={formData.registrationUrl}
        onChange={updateField('registrationUrl')}
        placeholder="https://example.com/register"
      />
      <FormTextarea
        id="prizeInfo"
        label="Prize Information"
        value={formData.prizeInfo}
        onChange={updateField('prizeInfo')}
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
