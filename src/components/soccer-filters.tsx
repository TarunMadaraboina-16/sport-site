"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RefreshButton } from "@/components/refresh-button";
import type { SoccerFilters as SoccerFiltersType } from "@/actions/soccer";

type FilterOptions = {
  ageGroups: string[];
  skillLevels: string[];
  genders: string[];
  trainingTypes: string[];
};

type SoccerFiltersProps = {
  filters: SoccerFiltersType;
  onFiltersChange: (filters: Partial<SoccerFiltersType>) => void;
  onRefresh: () => Promise<{ error: boolean; remaining?: number; timestamp?: number }>;
  filterOptions: FilterOptions;
};

export const SoccerFilters = (props: SoccerFiltersProps) => {
  const categories = [
    { value: "all" as const, label: "All" },
    { value: "teams" as const, label: "Teams" },
    { value: "trainers" as const, label: "Trainers" },
    { value: "camps" as const, label: "Camps" },
    { value: "tournaments" as const, label: "Tournaments" }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Filters</CardTitle>
          <RefreshButton onRefresh={props.onRefresh} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={props.filters.category === category.value ? "default" : "outline"}
              size="sm"
              onClick={() => props.onFiltersChange({ category: category.value })}
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Search..."
            value={props.filters.search}
            onChange={(e) => props.onFiltersChange({ search: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">Gender</Label>
          <Select
            value={props.filters.gender || "any"}
            onValueChange={(value) => props.onFiltersChange({ gender: value === "any" ? "" : value })}
          >
            <SelectTrigger id="gender">
              <SelectValue placeholder="Any gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any gender</SelectItem>
              {props.filterOptions.genders.map((gender) => (
                <SelectItem key={gender} value={gender}>{gender}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {(props.filters.category === "all" || props.filters.category === "teams") && (
          <div className="space-y-2">
            <Label htmlFor="age-group">Age Group</Label>
            <Select
              value={props.filters.ageGroup || "any"}
              onValueChange={(value) => props.onFiltersChange({ ageGroup: value === "any" ? "" : value })}
            >
              <SelectTrigger id="age-group">
                <SelectValue placeholder="Any age group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any age group</SelectItem>
                {props.filterOptions.ageGroups.map((age) => (
                  <SelectItem key={age} value={age}>{age}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {(props.filters.category === "all" || props.filters.category === "trainers") && (
          <div className="space-y-2">
            <Label htmlFor="training-type">Training Type</Label>
            <Select
              value={props.filters.trainingType || "any"}
              onValueChange={(value) => props.onFiltersChange({ trainingType: value === "any" ? "" : value })}
            >
              <SelectTrigger id="training-type">
                <SelectValue placeholder="Any training type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any training type</SelectItem>
                {props.filterOptions.trainingTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </CardContent>
    </Card>
  );
};