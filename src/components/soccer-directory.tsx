"use client";

import { useState, startTransition } from "react";
import { getSoccerData, invalidateSoccerData, type SoccerFilters as SoccerFiltersType } from "@/actions/soccer";
import type { team, player, trainer, camp, tournament } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { SoccerFilters } from "./soccer-filters";
import { Loader2 } from "lucide-react";
import { EntityCard } from "./shared/entity-card";

type SoccerData = {
  teams: (typeof team.$inferSelect)[];
  players: (typeof player.$inferSelect)[];
  trainers: (typeof trainer.$inferSelect)[];
  camps: (typeof camp.$inferSelect)[];
  tournaments: (typeof tournament.$inferSelect)[];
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

  // Clean, simple filter state - exact select values only
  const [filters, setFilters] = useState<SoccerFiltersType>({
    category: "all",
    ageGroup: "",
    gender: "",
    skillLevel: "",
    trainingType: "",
    search: ""
  });

  // Simple update function - no caching, just send exact form values to server
  const updateFilters = (newFilters: Partial<SoccerFiltersType>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);


    setLoading(true);
    startTransition(async () => {
      try {
        const newData = await getSoccerData(updatedFilters);
        setData(newData);
      } catch {
      } finally {
        setLoading(false);
      }
    });
  };

  const handleRefresh = async () => {
    // Invalidate server cache with user ID check
    const result = await invalidateSoccerData(props.userId);

    if (result.error) {
      return result;
    }

    // Simple refetch with current filters
    setLoading(true);
    startTransition(async () => {
      try {
        const newData = await getSoccerData(filters);
        setData(newData);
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

            {(filters.category === "all" || filters.category === "camps") && data.camps.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-semibold">Camps</h2>
                  <Badge variant="secondary">{data.camps.length}</Badge>
                </div>
                <div className="space-y-4">
                  {data.camps.map((camp) => (
                    <EntityCard
                      key={camp.id}
                      avatarSrc={camp.logoUrl}
                      avatarFallback={camp.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      title={camp.name}
                      subtitle="Soccer Camp"
                      description={camp.description}
                      sections={[
                        {
                          title: "Details",
                          content: (
                            <div className="space-y-1">
                              {camp.ageGroup && <div>Age: {camp.ageGroup}</div>}
                              {camp.gender && <div>Gender: {camp.gender}</div>}
                              {camp.skillLevel && <div>Level: {camp.skillLevel}</div>}
                              {camp.startDate && camp.endDate && (
                                <div>Dates: {camp.startDate} - {camp.endDate}</div>
                              )}
                            </div>
                          )
                        },
                        {
                          title: "Registration",
                          content: (
                            <div className="space-y-1">
                              {camp.registrationFee && <div>Fee: ${(camp.registrationFee / 100).toFixed(2)}</div>}
                              {camp.registrationDeadline && <div>Deadline: {camp.registrationDeadline}</div>}
                              {camp.maxParticipants && <div>Max participants: {camp.maxParticipants}</div>}
                            </div>
                          )
                        },
                        {
                          title: "Contact",
                          content: (
                            <div className="space-y-1">
                              {camp.contactEmail && <div className="truncate">{camp.contactEmail}</div>}
                              {camp.contactPhone && <div>{camp.contactPhone}</div>}
                              {!camp.contactEmail && !camp.contactPhone && <div>Not specified</div>}
                            </div>
                          )
                        },
                        {
                          title: "Location",
                          content: camp.location || 'Not specified'
                        }
                      ]}
                      actions={[
                        { label: "View Details" },
                        ...(camp.registrationUrl ? [{ label: "Register Now", variant: "outline" as const, href: camp.registrationUrl }] : []),
                        ...(camp.website ? [{ label: "Visit Website", variant: "outline" as const, href: camp.website }] : [])
                      ]}
                    />
                  ))}
                </div>
              </div>
            )}

            {(filters.category === "all" || filters.category === "tournaments") && data.tournaments.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-xl font-semibold">Tournaments</h2>
                  <Badge variant="secondary">{data.tournaments.length}</Badge>
                </div>
                <div className="space-y-4">
                  {data.tournaments.map((tournament) => (
                    <EntityCard
                      key={tournament.id}
                      avatarSrc={tournament.logoUrl}
                      avatarFallback={tournament.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      title={tournament.name}
                      subtitle="Soccer Tournament"
                      description={tournament.description}
                      sections={[
                        {
                          title: "Details",
                          content: (
                            <div className="space-y-1">
                              {tournament.ageGroup && <div>Age: {tournament.ageGroup}</div>}
                              {tournament.gender && <div>Gender: {tournament.gender}</div>}
                              {tournament.skillLevel && <div>Level: {tournament.skillLevel}</div>}
                              {tournament.format && <div>Format: {tournament.format}</div>}
                              {tournament.startDate && tournament.endDate && (
                                <div>Dates: {tournament.startDate} - {tournament.endDate}</div>
                              )}
                            </div>
                          )
                        },
                        {
                          title: "Registration",
                          content: (
                            <div className="space-y-1">
                              {tournament.entryFee && <div>Entry fee: ${(tournament.entryFee / 100).toFixed(2)}</div>}
                              {tournament.registrationDeadline && <div>Deadline: {tournament.registrationDeadline}</div>}
                              {tournament.maxTeams && <div>Max teams: {tournament.maxTeams}</div>}
                              {tournament.prizeInfo && <div>Prize: {tournament.prizeInfo}</div>}
                            </div>
                          )
                        },
                        {
                          title: "Contact",
                          content: (
                            <div className="space-y-1">
                              {tournament.contactEmail && <div className="truncate">{tournament.contactEmail}</div>}
                              {tournament.contactPhone && <div>{tournament.contactPhone}</div>}
                              {!tournament.contactEmail && !tournament.contactPhone && <div>Not specified</div>}
                            </div>
                          )
                        },
                        {
                          title: "Location",
                          content: tournament.location || 'Not specified'
                        }
                      ]}
                      actions={[
                        { label: "View Details" },
                        ...(tournament.registrationUrl ? [{ label: "Register Team", variant: "outline" as const, href: tournament.registrationUrl }] : []),
                        ...(tournament.website ? [{ label: "Visit Website", variant: "outline" as const, href: tournament.website }] : [])
                      ]}
                    />
                  ))}
                </div>
              </div>
            )}

            {data.teams.length === 0 && data.trainers.length === 0 && data.camps.length === 0 && data.tournaments.length === 0 && (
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