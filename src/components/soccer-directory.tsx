"use client";

import { useState, startTransition } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getSoccerData, type SoccerFilters } from "@/actions/soccer";
import type { team, player, trainer } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

type Team = typeof team.$inferSelect;
type Player = typeof player.$inferSelect;
type Trainer = typeof trainer.$inferSelect;

type SoccerData = {
  teams: Team[];
  players: Player[];
  trainers: Trainer[];
};

type FilterOptions = {
  ageGroups: string[];
  skillLevels: string[];
  genders: string[];
  trainingTypes: string[];
};

type SoccerDirectoryProps = {
  initialData: SoccerData;
  initialFilterOptions: FilterOptions;
};

export const SoccerDirectory = ({
  initialData,
  initialFilterOptions = { ageGroups: [], skillLevels: [], genders: [], trainingTypes: [] }
}: SoccerDirectoryProps) => {
  const [data, setData] = useState<SoccerData>(initialData);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SoccerFilters>({
    category: "all",
    ageGroup: "",
    skillLevel: "",
    location: "",
    gender: "",
    trainingType: "",
    search: ""
  });

  const updateFilters = (newFilters: Partial<SoccerFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    setLoading(true);
    startTransition(async () => {
      try {
        const newData = await getSoccerData(updatedFilters);
        setData(newData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    });
  };

  const categories = [
    { value: "all" as const, label: "All" },
    { value: "teams" as const, label: "Teams" },
    { value: "players" as const, label: "Players" },
    { value: "trainers" as const, label: "Trainers" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sticky Filter Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-6 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
              <CardDescription>Refine your search</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Category Filter */}
              <div className="space-y-2">
                <Label>Category</Label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category.value}
                      variant={filters.category === category.value ? "default" : "outline"}
                      size="sm"
                      className="text-xs"
                      onClick={() => updateFilters({ category: category.value })}
                    >
                      {category.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Search */}
              <div className="space-y-2">
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Search by name..."
                  value={filters.search}
                  onChange={(e) => updateFilters({ search: e.target.value })}
                />
              </div>

              {/* Age Group Filter */}
              {(filters.category === "all" || filters.category === "teams") && (
                <div className="space-y-2">
                  <Label>Age Group</Label>
                  <Select value={filters.ageGroup || "any"} onValueChange={(value) => updateFilters({ ageGroup: value === "any" ? "" : value as string })}>
                    <SelectTrigger>
                      <SelectValue>
                        {filters.ageGroup || "Any age group"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any age group</SelectItem>
                      {initialFilterOptions.ageGroups.map((age) => (
                        <SelectItem key={age} value={age}>{age}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Skill Level Filter */}
              {(filters.category === "all" || filters.category === "teams") && (
                <div className="space-y-2">
                  <Label>Skill Level</Label>
                  <Select value={filters.skillLevel || "any"} onValueChange={(value) => updateFilters({ skillLevel: value === "any" ? "" : value as string })}>
                    <SelectTrigger>
                      <SelectValue>
                        {filters.skillLevel || "Any skill level"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any skill level</SelectItem>
                      {initialFilterOptions.skillLevels.map((skill) => (
                        <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Gender Filter */}
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select value={filters.gender || "any"} onValueChange={(value) => updateFilters({ gender: value === "any" ? "" : value as string })}>
                  <SelectTrigger>
                    <SelectValue>
                      {filters.gender || "Any gender"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any gender</SelectItem>
                    {initialFilterOptions.genders.map((gender) => (
                      <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Training Type Filter */}
              {(filters.category === "all" || filters.category === "trainers") && (
                <div className="space-y-2">
                  <Label>Training Type</Label>
                  <Select value={filters.trainingType || "any"} onValueChange={(value) => updateFilters({ trainingType: value === "any" ? "" : value as string })}>
                    <SelectTrigger>
                      <SelectValue>
                        {filters.trainingType || "Any type"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any type</SelectItem>
                      {initialFilterOptions.trainingTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Clear Filters */}
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => {
                  const clearedFilters = {
                    category: "all" as const,
                    ageGroup: "",
                    skillLevel: "",
                    location: "",
                    gender: "",
                    trainingType: "",
                    search: ""
                  };
                  setFilters(clearedFilters);
                  updateFilters(clearedFilters);
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Content Grid */}
      <div className="lg:col-span-3">
        <div className="space-y-8">
          {/* Teams Section */}
          {(filters.category === "all" || filters.category === "teams") && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                Teams
                <Badge variant="secondary">{loading ? "..." : data.teams.length}</Badge>
              </h2>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
                  <span className="text-muted-foreground">Loading teams...</span>
                </div>
              ) : data.teams.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {data.teams.map((team) => (
                    <Card key={team.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                          {team.logoUrl && (
                            <Image
                              src={team.logoUrl}
                              alt={`${team.name} logo`}
                              width={40}
                              height={40}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          )}
                          <div className="flex-1">
                            <CardTitle className="text-lg">{team.name}</CardTitle>
                            <CardDescription>{team.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2 text-sm">
                          {team.ageGroup && <Badge variant="outline">{team.ageGroup}</Badge>}
                          {team.skillLevel && <Badge variant="outline">{team.skillLevel}</Badge>}
                          {team.gender && <Badge variant="outline">{team.gender}</Badge>}
                        </div>
                        {team.description && (
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                            {team.description}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No teams found matching your criteria.</p>
                </div>
              )}
            </div>
          )}

          {/* Players Section */}
          {(filters.category === "all" || filters.category === "players") && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                Players
                <Badge variant="secondary">{loading ? "..." : data.players.length}</Badge>
              </h2>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
                  <span className="text-muted-foreground">Loading players...</span>
                </div>
              ) : data.players.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {data.players.map((player) => (
                    <Card key={player.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">
                          {player.firstName} {player.lastName}
                        </CardTitle>
                        <CardDescription>Age: {player.age}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2 text-sm">
                          {player.gender && <Badge variant="outline">{player.gender}</Badge>}
                          {player.primarySport && <Badge variant="outline">{player.primarySport}</Badge>}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No players found matching your criteria.</p>
                </div>
              )}
            </div>
          )}

          {/* Trainers Section */}
          {(filters.category === "all" || filters.category === "trainers") && (
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                Trainers
                <Badge variant="secondary">{loading ? "..." : data.trainers.length}</Badge>
              </h2>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
                  <span className="text-muted-foreground">Loading trainers...</span>
                </div>
              ) : data.trainers.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {data.trainers.map((trainer) => (
                    <Link key={trainer.id} href={`/sports/soccer/trainers/${trainer.id}`}>
                      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                        <CardHeader className="pb-2">
                          <div className="flex items-center gap-3">
                            {trainer.logoUrl && (
                              <Image
                                src={trainer.logoUrl}
                                alt={`${trainer.name} logo`}
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            )}
                            <div className="flex-1">
                              <CardTitle className="text-lg">{trainer.name}</CardTitle>
                              <CardDescription className="capitalize">
                                {trainer.trainerType}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2 text-sm mb-2">
                            {trainer.trainingType && <Badge variant="outline">{trainer.trainingType}</Badge>}
                            {trainer.trainingLocation && <Badge variant="outline">{trainer.trainingLocation}</Badge>}
                            {trainer.genderServed && <Badge variant="outline">Serves: {trainer.genderServed}</Badge>}
                          </div>
                          {trainer.description && (
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {trainer.description}
                            </p>
                          )}
                          {(trainer.individualPriceMin || trainer.groupPriceMin) && (
                            <div className="mt-2 text-sm text-muted-foreground">
                              {trainer.individualPriceMin && (
                                <div>Individual: ${trainer.individualPriceMin / 100}/hr</div>
                              )}
                              {trainer.groupPriceMin && (
                                <div>Group: ${trainer.groupPriceMin / 100}/hr</div>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No trainers found matching your criteria.</p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};