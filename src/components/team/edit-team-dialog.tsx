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
import { Textarea } from "@/components/ui/textarea";
import { updateTeam } from "@/actions/team";
import { TeamType } from "@/db/schema";

type EditTeamDialogProps = {
  team: TeamType;
  children: React.ReactNode;
}

export const EditTeamDialog = (props: EditTeamDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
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
    maxPlayers: "",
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
        maxPlayers: props.team.maxPlayers?.toString() || "20",
        registrationFee: props.team.registrationFee ? (props.team.registrationFee / 100).toString() : "",
        contactEmail: props.team.contactEmail || "",
        contactPhone: props.team.contactPhone || "",
        website: props.team.website || "",
        requirements: props.team.requirements || "",
      });
    }
  }, [open, props.team]);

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
        maxPlayers: parseInt(formData.maxPlayers) || undefined,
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

  const sports = ["Soccer"];
  const ageGroups = ["U6", "U8", "U10", "U12", "U14", "U16", "U18"];
  const skillLevels = ["Beginner", "Intermediate", "Advanced", "All Levels"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={props.children} />
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Team</DialogTitle>
            <DialogDescription>
              Update team information for {props.team.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Basic Information */}
            <div className="grid items-center gap-2">
              <Label htmlFor="name">Team Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="grid items-center gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="sport">Sport</Label>
                <Select value={formData.sport} onValueChange={(value) => setFormData({ ...formData, sport: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select sport" />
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

              <div className="grid items-center gap-2">
                <Label htmlFor="logoUrl">Logo URL</Label>
                <Input
                  id="logoUrl"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  placeholder="https://example.com/logo.png"
                />
              </div>
            </div>

            {/* Team Classification */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="ageGroup">Age Group</Label>
                <Select value={formData.ageGroup} onValueChange={(value) => setFormData({ ...formData, ageGroup: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select age group" />
                  </SelectTrigger>
                  <SelectContent>
                    {ageGroups.map((age) => (
                      <SelectItem key={age} value={age}>
                        {age}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid items-center gap-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="coed">Coed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="teamType">Team Type</Label>
                <Select value={formData.teamType} onValueChange={(value) => setFormData({ ...formData, teamType: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select team type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recreational">Recreational</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                    <SelectItem value="both">Both</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid items-center gap-2">
                <Label htmlFor="skillLevel">Skill Level</Label>
                <Select value={formData.skillLevel} onValueChange={(value) => setFormData({ ...formData, skillLevel: value })}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select skill level" />
                  </SelectTrigger>
                  <SelectContent>
                    {skillLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid items-center gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="City, State"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                />
              </div>

              <div className="grid items-center gap-2">
                <Label htmlFor="contactPhone">Contact Phone</Label>
                <Input
                  id="contactPhone"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid items-center gap-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://example.com"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Update Team</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};