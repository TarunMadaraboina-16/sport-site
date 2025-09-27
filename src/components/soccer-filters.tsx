"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { SoccerFilters } from "@/actions/soccer";

type FilterOptions = {
  ageGroups: string[];
  skillLevels: string[];
  genders: string[];
  trainingTypes: string[];
};

type SoccerFiltersProps = {
  filters: SoccerFilters;
  onFiltersChange: (filters: Partial<SoccerFilters>) => void;
  filterOptions: FilterOptions;
};

export const SoccerFiltersComponent = (props: SoccerFiltersProps) => {
  const categories = [
    { value: "all" as const, label: "All" },
    { value: "teams" as const, label: "Teams" },
    { value: "players" as const, label: "Players" },
    { value: "trainers" as const, label: "Trainers" }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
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

        <Input
          placeholder="Search..."
          value={props.filters.search}
          onChange={(e) => props.onFiltersChange({ search: e.target.value })}
        />

        <Select
          value={props.filters.gender || "any"}
          onValueChange={(value) => props.onFiltersChange({ gender: value === "any" ? "" : value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Any gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any gender</SelectItem>
            {props.filterOptions.genders.map((gender) => (
              <SelectItem key={gender} value={gender}>{gender}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {(props.filters.category === "all" || props.filters.category === "teams") && (
          <Select
            value={props.filters.ageGroup || "any"}
            onValueChange={(value) => props.onFiltersChange({ ageGroup: value === "any" ? "" : value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Any age group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any age group</SelectItem>
              {props.filterOptions.ageGroups.map((age) => (
                <SelectItem key={age} value={age}>{age}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {(props.filters.category === "all" || props.filters.category === "trainers") && (
          <Select
            value={props.filters.trainingType || "any"}
            onValueChange={(value) => props.onFiltersChange({ trainingType: value === "any" ? "" : value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Any training type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any training type</SelectItem>
              {props.filterOptions.trainingTypes.map((type) => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </CardContent>
    </Card>
  );
};