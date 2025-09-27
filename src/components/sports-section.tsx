import { Card } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export const SportsSection = () => {
  const sportTypes = [
    { name: 'SOCCER', image: 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=600&h=400&fit=crop', available: true },
    { name: 'BASKETBALL', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop', available: false },
    { name: 'TENNIS', image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop', available: false },
    { name: 'GOLF', image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&h=400&fit=crop', available: false },
    { name: 'VOLLEYBALL', image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&h=400&fit=crop', available: false },
    { name: 'FOOTBALL', image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=600&h=400&fit=crop', available: false },
  ];

  return (
    <div id="sports" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Available Sports
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse youth sports opportunities across Pennsylvania
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2">
          {sportTypes.map((sport, index) => (
            <Card key={index} className="p-0 relative h-64 overflow-hidden">
              {sport.available ? (
                <Link
                  href={`/sports/${sport.name.toLowerCase()}`}
                  className="group absolute inset-0"
                >
                  <Image
                    src={sport.image}
                    alt={sport.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="bg-primary text-primary-foreground backdrop-blur-sm px-4 py-1 rounded text-sm font-medium">
                        {sport.name}
                      </span>
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="group absolute inset-0">
                  <Image
                    src={sport.image}
                    alt={sport.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105 group-hover:opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="bg-primary text-primary-foreground backdrop-blur-sm px-4 py-1 rounded text-sm font-medium">
                        {sport.name}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-xl font-bold bg-black/60 px-4 py-2 rounded">COMING SOON</span>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};