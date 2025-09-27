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
import { Checkbox } from "@/components/ui/checkbox";
import { updateTrainer } from "@/actions/trainer";
import { TrainerType } from "@/db/schema";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type EditTrainerDialogProps = {
  trainer: TrainerType;
  children: React.ReactNode;
}

export const EditTrainerDialog = (props: EditTrainerDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    logoUrl: "",
    primaryAddress: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
    trainerType: "",
    trainingLocation: "",
    trainingType: "",
    willingToTravel: false,
    daysOfWeek: [] as string[],
    timeSlots: [] as string[],
    ageGroups: [] as string[],
    genderServed: "",
    individualPriceMin: "",
    individualPriceMax: "",
    groupPriceMin: "",
    groupPriceMax: "",
    accolades: [] as string[],
    certificates: [] as string[],
    sports: [] as string[],
    isPublic: true,
    isActive: true,
  });

  useEffect(() => {
    if (open) {
      setFormData({
        name: props.trainer.name,
        description: props.trainer.description || "",
        logoUrl: props.trainer.logoUrl || "",
        primaryAddress: props.trainer.primaryAddress || "",
        contactEmail: props.trainer.contactEmail || "",
        contactPhone: props.trainer.contactPhone || "",
        website: props.trainer.website || "",
        trainerType: props.trainer.trainerType,
        trainingLocation: props.trainer.trainingLocation,
        trainingType: props.trainer.trainingType,
        willingToTravel: props.trainer.willingToTravel || false,
        daysOfWeek: props.trainer.daysOfWeek || [],
        timeSlots: props.trainer.timeSlots || [],
        ageGroups: props.trainer.ageGroups || [],
        genderServed: props.trainer.genderServed || "",
        individualPriceMin: props.trainer.individualPriceMin ? (props.trainer.individualPriceMin / 100).toString() : "",
        individualPriceMax: props.trainer.individualPriceMax ? (props.trainer.individualPriceMax / 100).toString() : "",
        groupPriceMin: props.trainer.groupPriceMin ? (props.trainer.groupPriceMin / 100).toString() : "",
        groupPriceMax: props.trainer.groupPriceMax ? (props.trainer.groupPriceMax / 100).toString() : "",
        accolades: props.trainer.accolades || [],
        certificates: props.trainer.certificates || [],
        sports: props.trainer.sports || ["soccer"],
        isPublic: props.trainer.isPublic || true,
        isActive: props.trainer.isActive || true,
      });
    }
  }, [open, props.trainer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateTrainer({
        trainerId: props.trainer.id,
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
        willingToTravel: formData.willingToTravel,
        daysOfWeek: formData.daysOfWeek.length > 0 ? formData.daysOfWeek : undefined,
        timeSlots: formData.timeSlots.length > 0 ? formData.timeSlots : undefined,
        ageGroups: formData.ageGroups.length > 0 ? formData.ageGroups : undefined,
        genderServed: formData.genderServed as "male" | "female" | "both" || undefined,
        individualPriceMin: formData.individualPriceMin ? parseInt(formData.individualPriceMin) * 100 : undefined,
        individualPriceMax: formData.individualPriceMax ? parseInt(formData.individualPriceMax) * 100 : undefined,
        groupPriceMin: formData.groupPriceMin ? parseInt(formData.groupPriceMin) * 100 : undefined,
        groupPriceMax: formData.groupPriceMax ? parseInt(formData.groupPriceMax) * 100 : undefined,
        accolades: formData.accolades.length > 0 ? formData.accolades : undefined,
        certificates: formData.certificates.length > 0 ? formData.certificates : undefined,
        sports: formData.sports,
        isPublic: formData.isPublic,
        isActive: formData.isActive,
      });
      setOpen(false);
    } catch (error) {
      console.error("Failed to update trainer:", error);
    }
  };

  const sports = ["Soccer"];
  const ageGroupOptions = ["U6", "U8", "U10", "U12", "U14", "U16", "U18", "Adult"];

  const handleArrayFieldChange = (field: string, value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }));
  };

  const handleReset = () => {
    setFormData({
      name: props.trainer.name,
      description: props.trainer.description || "",
      logoUrl: props.trainer.logoUrl || "",
      primaryAddress: props.trainer.primaryAddress || "",
      contactEmail: props.trainer.contactEmail || "",
      contactPhone: props.trainer.contactPhone || "",
      website: props.trainer.website || "",
      trainerType: props.trainer.trainerType,
      trainingLocation: props.trainer.trainingLocation,
      trainingType: props.trainer.trainingType,
      willingToTravel: props.trainer.willingToTravel || false,
      daysOfWeek: props.trainer.daysOfWeek || [],
      timeSlots: props.trainer.timeSlots || [],
      ageGroups: props.trainer.ageGroups || [],
      genderServed: props.trainer.genderServed || "",
      individualPriceMin: props.trainer.individualPriceMin ? (props.trainer.individualPriceMin / 100).toString() : "",
      individualPriceMax: props.trainer.individualPriceMax ? (props.trainer.individualPriceMax / 100).toString() : "",
      groupPriceMin: props.trainer.groupPriceMin ? (props.trainer.groupPriceMin / 100).toString() : "",
      groupPriceMax: props.trainer.groupPriceMax ? (props.trainer.groupPriceMax / 100).toString() : "",
      accolades: props.trainer.accolades || [],
      certificates: props.trainer.certificates || [],
      sports: props.trainer.sports,
      isPublic: props.trainer.isPublic,
      isActive: props.trainer.isActive,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={props.children as React.ReactElement<Record<string, unknown>>} />
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Trainer Profile</DialogTitle>
            <DialogDescription>
              Update trainer information for {props.trainer.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Basic Information */}
            <div className="grid items-center gap-2">
              <Label htmlFor="name">Name/Organization *</Label>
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
                placeholder="Describe your training approach and experience"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="trainerType">Trainer Type *</Label>
                <Select value={formData.trainerType} onValueChange={(value) => setFormData({ ...formData, trainerType: value as string })}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="independent">Independent</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid items-center gap-2">
                <Label htmlFor="logoUrl">Logo/Photo URL</Label>
                <Input
                  id="logoUrl"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  placeholder="https://example.com/logo.png"
                />
              </div>
            </div>

            {/* Training Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="trainingLocation">Training Location *</Label>
                <Select value={formData.trainingLocation} onValueChange={(value) => setFormData({ ...formData, trainingLocation: value as string })}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="indoor">Indoor</SelectItem>
                    <SelectItem value="outdoor">Outdoor</SelectItem>
                    <SelectItem value="both">Both</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid items-center gap-2">
                <Label htmlFor="trainingType">Training Type *</Label>
                <Select value={formData.trainingType} onValueChange={(value) => setFormData({ ...formData, trainingType: value as string })}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual</SelectItem>
                    <SelectItem value="group">Group</SelectItem>
                    <SelectItem value="both">Both</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="willingToTravel"
                checked={formData.willingToTravel}
                onCheckedChange={(checked) => setFormData({ ...formData, willingToTravel: !!checked })}
              />
              <Label htmlFor="willingToTravel">Willing to travel to client location</Label>
            </div>

            {/* Demographics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid items-center gap-2">
                <Label htmlFor="genderServed">Gender Served</Label>
                <Select value={formData.genderServed} onValueChange={(value) => setFormData({ ...formData, genderServed: value as string })}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="both">Both</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid items-center gap-2">
                <Label htmlFor="sport">Sports</Label>
                <Select value={formData.sports[0]} onValueChange={(value) => setFormData({ ...formData, sports: [value as string] })}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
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

            {/* Age Groups */}
            <div className="grid items-center gap-2">
              <Label>Age Groups Served</Label>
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

            {/* Contact Information */}
            <div className="grid items-center gap-2">
              <Label htmlFor="primaryAddress">Primary Address</Label>
              <Input
                id="primaryAddress"
                value={formData.primaryAddress}
                onChange={(e) => setFormData({ ...formData, primaryAddress: e.target.value })}
                placeholder="Street Address, City, State"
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

            {/* Pricing */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Individual Training Price Range (per hour)</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Min ($)"
                    value={formData.individualPriceMin}
                    onChange={(e) => setFormData({ ...formData, individualPriceMin: e.target.value })}
                  />
                  <Input
                    placeholder="Max ($)"
                    value={formData.individualPriceMax}
                    onChange={(e) => setFormData({ ...formData, individualPriceMax: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Group Training Price Range (per hour)</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Min ($)"
                    value={formData.groupPriceMin}
                    onChange={(e) => setFormData({ ...formData, groupPriceMin: e.target.value })}
                  />
                  <Input
                    placeholder="Max ($)"
                    value={formData.groupPriceMax}
                    onChange={(e) => setFormData({ ...formData, groupPriceMax: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Visibility Settings */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isPublic"
                  checked={formData.isPublic}
                  onCheckedChange={(checked) => setFormData({ ...formData, isPublic: !!checked })}
                />
                <Label htmlFor="isPublic">Publicly visible</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: !!checked })}
                />
                <Label htmlFor="isActive">Currently active</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <AlertDialog>
                <AlertDialogTrigger
                  render={
                    <Button type="button" variant="destructive">
                      Reset
                    </Button>
                  }
                />
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset Form</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to reset all changes? This will restore the original values.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogClose
                      render={<Button variant="outline">Cancel</Button>}
                    />
                    <AlertDialogClose
                      render={<Button variant="destructive" onClick={handleReset}>Reset</Button>}
                    />
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <Button type="submit">Update Trainer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};