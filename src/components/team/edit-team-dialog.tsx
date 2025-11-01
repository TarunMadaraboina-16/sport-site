"use client";

import { useState, useEffect } from "react";
import { EntityDialog } from "@/components/shared/entity-dialog";
import { FormField, FormSelect, FormTextarea } from "@/components/shared/form-fields";
import { updateTeam } from "@/actions/team";
import { TeamType } from "@/db/schema";
import { AGE_GROUPS, GENDERS, SKILL_LEVELS, SPORTS, TEAM_TYPES, FIELD_TYPES, SEASON_TYPES } from "@/lib/constants/form-options";
import { useFormData } from "@/hooks/useFormData";

type EditTeamDialogProps = {
  team: TeamType;
  children: React.ReactElement<Record<string, unknown>>;
}

export const EditTeamDialog = (props: EditTeamDialogProps) => {
  const [open, setOpen] = useState(false);
  const { formData, updateField, setFormData } = useFormData({
    name: "",
    description: "",
    sport: "",
    logoUrl: "",
    location: "",
    ageGroup: "",
    gender: "",
    teamType: "",
    skillLevel: "",
    fieldType: "",
    seasonType: "",
    seasonStart: "",
    seasonEnd: "",
    registrationFee: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    requirements: "",
  });

  useEffect(() => {
    if (open) {
      setFormData({
        name: props.team.name,
        description: props.team.description || "",
        sport: props.team.sport,
        logoUrl: props.team.logoUrl || "",
        location: props.team.location || "",
        ageGroup: props.team.ageGroup || "",
        gender: props.team.gender || "",
        teamType: props.team.teamType || "",
        skillLevel: props.team.skillLevel || "",
        fieldType: props.team.fieldType || "",
        seasonType: props.team.seasonType || "",
        seasonStart: props.team.seasonStart || "",
        seasonEnd: props.team.seasonEnd || "",
        registrationFee: props.team.registrationFee ? (props.team.registrationFee / 100).toString() : "",
        contactEmail: props.team.contactEmail || "",
        contactPhone: props.team.contactPhone || "",
        website: props.team.website || "",
        requirements: props.team.requirements || "",
      });
    }
  }, [open, props.team, setFormData]);

  const handleReset = () => {
    setFormData({
      name: props.team.name,
      description: props.team.description || "",
      sport: props.team.sport,
      logoUrl: props.team.logoUrl || "",
      location: props.team.location || "",
      ageGroup: props.team.ageGroup || "",
      gender: props.team.gender || "",
      teamType: props.team.teamType || "",
      skillLevel: props.team.skillLevel || "",
      fieldType: props.team.fieldType || "",
      seasonType: props.team.seasonType || "",
      seasonStart: props.team.seasonStart || "",
      seasonEnd: props.team.seasonEnd || "",
      registrationFee: props.team.registrationFee ? (props.team.registrationFee / 100).toString() : "",
      contactEmail: props.team.contactEmail || "",
      contactPhone: props.team.contactPhone || "",
      website: props.team.website || "",
      requirements: props.team.requirements || "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateTeam({
        teamId: props.team.id,
        name: formData.name,
        description: formData.description || undefined,
        sport: formData.sport,
        logoUrl: formData.logoUrl || undefined,
        location: formData.location || undefined,
        ageGroup: formData.ageGroup || undefined,
        gender: formData.gender as "male" | "female" | "coed" || undefined,
        teamType: formData.teamType as "recreational" | "travel" | "both" || undefined,
        skillLevel: formData.skillLevel || undefined,
        fieldType: formData.fieldType as "turf" | "grass" | "both" || undefined,
        seasonType: formData.seasonType as "full_season" | "select_team" || undefined,
        seasonStart: formData.seasonStart || undefined,
        seasonEnd: formData.seasonEnd || undefined,
        registrationFee: formData.registrationFee ? parseInt(formData.registrationFee) * 100 : undefined,
        contactEmail: formData.contactEmail || undefined,
        contactPhone: formData.contactPhone || undefined,
        website: formData.website || undefined,
        requirements: formData.requirements || undefined,
      });
      setOpen(false);
    } catch (error) {
      console.error("Failed to update team:", error);
    }
  };

  return (
    <EntityDialog
      open={open}
      onOpenChange={setOpen}
      title="Edit Team"
      description={`Update information for ${props.team.name}`}
      submitLabel="Update Team"
      onSubmit={handleSubmit}
      onReset={handleReset}
      trigger={props.children}
    >
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="name"
          label="Team Name"
          value={formData.name}
          onChange={updateField('name')}
          required
        />
        <FormField
          id="website"
          label="Website"
          value={formData.website}
          onChange={updateField('website')}
          placeholder="https://example.com"
        />
      </div>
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
          id="logoUrl"
          label="Logo URL"
          value={formData.logoUrl}
          onChange={updateField('logoUrl')}
          placeholder="https://example.com/logo.png"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="location"
          label="Location"
          value={formData.location}
          onChange={updateField('location')}
        />
        <FormSelect
          id="ageGroup"
          label="Age Group"
          value={formData.ageGroup}
          onChange={updateField('ageGroup')}
          options={AGE_GROUPS.map((age) => ({ value: age, label: age }))}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="gender"
          label="Gender"
          value={formData.gender}
          onChange={updateField('gender')}
          options={GENDERS}
        />
        <FormSelect
          id="teamType"
          label="Team Type"
          value={formData.teamType}
          onChange={updateField('teamType')}
          options={TEAM_TYPES}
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
          id="fieldType"
          label="Field Type"
          value={formData.fieldType}
          onChange={updateField('fieldType')}
          options={FIELD_TYPES}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          id="seasonType"
          label="Season Type"
          value={formData.seasonType}
          onChange={updateField('seasonType')}
          options={SEASON_TYPES}
        />
        <FormField
          id="registrationFee"
          label="Registration Fee ($)"
          type="number"
          value={formData.registrationFee}
          onChange={updateField('registrationFee')}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="seasonStart"
          label="Season Start"
          type="date"
          value={formData.seasonStart}
          onChange={updateField('seasonStart')}
        />
        <FormField
          id="seasonEnd"
          label="Season End"
          type="date"
          value={formData.seasonEnd}
          onChange={updateField('seasonEnd')}
        />
      </div>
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
    </EntityDialog>
  );
};
