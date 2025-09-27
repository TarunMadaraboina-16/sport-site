"use client";

import { useState, startTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSoccerData, type SoccerFilters } from "@/actions/soccer";
import type { team, player, trainer } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { SoccerFiltersComponent } from "./soccer-filters";
import { Loader2 } from "lucide-react";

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

export const SoccerDirectory = ({
  initialData,
  initialFilterOptions = { ageGroups: [], skillLevels: [], genders: [], trainingTypes: [] }
}: {
  initialData: SoccerData;
  initialFilterOptions: FilterOptions;
}) => {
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
  const [cache, setCache] = useState<Map<string, SoccerData>>(new Map([
    [JSON.stringify({ category: "all" }), initialData]
  ]));

  const updateFilters = (newFilters: Partial<SoccerFilters>) => {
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[calc(100vh-12rem)]">
      <div className="lg:col-span-1">
        <SoccerFiltersComponent
          filters={filters}
          onFiltersChange={updateFilters}
          filterOptions={initialFilterOptions}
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
            <h2 className="text-xl font-semibold mb-4">Teams <Badge variant="secondary">{data.teams.length}</Badge></h2>
            <div className="grid gap-4 md:grid-cols-2">
              {data.teams.map((team) => (
                <Card key={team.id}>
                  <CardHeader>
                    <CardTitle>{team.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      {team.ageGroup && <Badge variant="outline">{team.ageGroup}</Badge>}
                      {team.gender && <Badge variant="outline">{team.gender}</Badge>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {(filters.category === "all" || filters.category === "players") && data.players.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Players <Badge variant="secondary">{data.players.length}</Badge></h2>
            <div className="grid gap-4 md:grid-cols-2">
              {data.players.map((player) => (
                <Card key={player.id}>
                  <CardHeader>
                    <CardTitle>{player.firstName} {player.lastName}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Badge variant="outline">Age {player.age}</Badge>
                      {player.gender && <Badge variant="outline">{player.gender}</Badge>}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {(filters.category === "all" || filters.category === "trainers") && data.trainers.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Trainers <Badge variant="secondary">{data.trainers.length}</Badge></h2>
            <div className="grid gap-4 md:grid-cols-2">
              {data.trainers.map((trainer) => (
                <Card key={trainer.id}>
                  <CardHeader>
                    <CardTitle>{trainer.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      {trainer.trainingType && <Badge variant="outline">{trainer.trainingType}</Badge>}
                      {trainer.genderServed && <Badge variant="outline">Serves {trainer.genderServed}</Badge>}
                    </div>
                  </CardContent>
                </Card>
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