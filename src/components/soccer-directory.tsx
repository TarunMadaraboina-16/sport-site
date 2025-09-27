"use client";

import { useState, startTransition } from "react";
import { getSoccerData, invalidateSoccerData, type SoccerFilters as SoccerFiltersType } from "@/actions/soccer";
import type { team, player, trainer } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { SoccerFilters } from "./soccer-filters";
import { Loader2 } from "lucide-react";
import { EntityCard } from "./ui/entity-card";

type SoccerData = {
  teams: (typeof team.$inferSelect)[];
  players: (typeof player.$inferSelect)[];
  trainers: (typeof trainer.$inferSelect)[];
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
  userId?: string;
};

export const SoccerDirectory = (props: SoccerDirectoryProps) => {
  const [data, setData] = useState<SoccerData>(props.initialData);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SoccerFiltersType>({
    category: "all",
    ageGroup: "",
    skillLevel: "",
    location: "",
    gender: "",
    trainingType: "",
    search: ""
  });
  const [cache, setCache] = useState<Map<string, SoccerData>>(new Map([
    [JSON.stringify({
      category: "all",
      ageGroup: "",
      skillLevel: "",
      location: "",
      gender: "",
      trainingType: "",
      search: ""
    }), props.initialData]
  ]));

  const updateFilters = (newFilters: Partial<SoccerFiltersType>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    const cacheKey = JSON.stringify(updatedFilters);
    const cachedData = cache.get(cacheKey);

    if (cachedData) {
      setData(cachedData);
      return;
    }

    setLoading(true);
    startTransition(async () => {
      try {
        const newData = await getSoccerData(updatedFilters);
        setData(newData);
        setCache(prev => new Map(prev).set(cacheKey, newData));
      } finally {
        setLoading(false);
      }
    });
  };

  const handleRefresh = async () => {
    // Invalidate server cache with user ID check
    const result = await invalidateSoccerData(props.userId);

    if (result.error) {
      // Still on cooldown
      return result;
    }

    // Clear client cache and refetch
    const cacheKey = JSON.stringify(filters);
    setCache(prev => {
      const newCache = new Map(prev);
      newCache.delete(cacheKey);
      return newCache;
    });

    setLoading(true);
    startTransition(async () => {
      try {
        const newData = await getSoccerData(filters);
        setData(newData);
        setCache(prev => new Map(prev).set(cacheKey, newData));
      } finally {
        setLoading(false);
      }
    });

    return result;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[calc(100vh-12rem)]">
      <div className="lg:col-span-1">
        <SoccerFilters
          filters={filters}
          onFiltersChange={updateFilters}
          onRefresh={handleRefresh}
          filterOptions={props.initialFilterOptions}
        />
      </div>

      <div className="lg:col-span-3 space-y-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="size-4 animate-spin text-muted-foreground" />
              <p className="text-muted-foreground">Loading...</p>
            </div>
          </div>
        ) : (
          <>
            {(filters.category === "all" || filters.category === "teams") && data.teams.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-semibold">Teams</h2>
                  <Badge variant="secondary">{data.teams.length}</Badge>
                </div>
                <div className="space-y-4">
                  {data.teams.map((team) => (
                    <EntityCard
                      key={team.id}
                      avatarSrc={team.logoUrl}
                      avatarFallback={team.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      title={team.name}
                      subtitle={team.teamType ? `${team.teamType.charAt(0).toUpperCase() + team.teamType.slice(1)} Team` : 'Soccer Team'}
                      description={team.description}
                      sections={[
                        {
                          title: "Details",
                          content: (
                            <div className="space-y-1">
                              {team.ageGroup && <div>{team.ageGroup}</div>}
                              {team.gender && <div>{team.gender}</div>}
                              {team.skillLevel && <div>{team.skillLevel}</div>}
                            </div>
                          )
                        },
                        {
                          title: "Contact",
                          content: (
                            <div className="space-y-1">
                              {team.contactEmail && <div className="truncate">{team.contactEmail}</div>}
                              {team.contactPhone && <div>{team.contactPhone}</div>}
                              {!team.contactEmail && !team.contactPhone && <div>Not specified</div>}
                            </div>
                          )
                        },
                        {
                          title: "Location",
                          content: team.location || 'Not specified'
                        }
                      ]}
                      actions={[
                        { label: "View Team" },
                        ...(team.website ? [{ label: "Visit Website", variant: "outline" as const, href: team.website }] : [])
                      ]}
                    />
                  ))}
                </div>
              </div>
            )}

            {(filters.category === "all" || filters.category === "players") && data.players.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-semibold">Players</h2>
                  <Badge variant="secondary">{data.players.length}</Badge>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {data.players.map((player) => (
                    <EntityCard
                      key={player.id}
                      avatarFallback={player.firstName[0]}
                      title={player.firstName}
                      subtitle="Soccer Player"
                      sections={[
                        {
                          title: "Details",
                          content: (
                            <div className="space-y-1">
                              <div>Age: {player.age}</div>
                              <div>Gender: {player.gender}</div>
                            </div>
                          )
                        }
                      ]}
                      actions={[
                        { label: "View Player" },
                        { label: "Message", variant: "outline" as const }
                      ]}
                    />
                  ))}
                </div>
              </div>
            )}

            {(filters.category === "all" || filters.category === "trainers") && data.trainers.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-semibold">Trainers</h2>
                  <Badge variant="secondary">{data.trainers.length}</Badge>
                </div>
                <div className="space-y-4">
                  {data.trainers.map((trainer) => (
                    <EntityCard
                      key={trainer.id}
                      avatarSrc={trainer.logoUrl}
                      avatarFallback={trainer.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      title={trainer.name}
                      subtitle={`${trainer.trainerType} trainer`}
                      description={trainer.description}
                      sections={[
                        {
                          title: "Details",
                          content: (
                            <div className="space-y-1">
                              <div>Type: {trainer.trainingType === 'both' ? 'Individual & Group' : trainer.trainingType || 'Not specified'}</div>
                              <div>Travel: {trainer.willingToTravel ? 'Yes' : 'No'}</div>
                            </div>
                          )
                        },
                        {
                          title: "Serves",
                          content: (
                            <div className="space-y-1">
                              <div>Gender: {trainer.genderServed || 'All'}</div>
                              {trainer.ageGroups && trainer.ageGroups.length > 0 && (
                                <div>Ages: {trainer.ageGroups.join(', ')}</div>
                              )}
                            </div>
                          )
                        },
                        {
                          title: "Contact",
                          content: (
                            <div className="space-y-1">
                              {trainer.contactEmail && <div>{trainer.contactEmail}</div>}
                              {trainer.contactPhone && <div>{trainer.contactPhone}</div>}
                              {!trainer.contactEmail && !trainer.contactPhone && <div>Not specified</div>}
                            </div>
                          )
                        },
                        {
                          title: "Location",
                          content: trainer.primaryAddress || 'Not specified'
                        }
                      ]}
                      actions={[
                        { label: "View Profile" },
                        ...(trainer.website ? [{ label: "Visit Website", variant: "outline" as const, href: trainer.website }] : [])
                      ]}
                    />
                  ))}
                </div>
              </div>
            )}

            {data.teams.length === 0 && data.players.length === 0 && data.trainers.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No results found</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};