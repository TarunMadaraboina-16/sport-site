import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";

export const Hero = () => {
  return (
    <div className="bg-background pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Find Youth Sports
            </h1>

            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Find local teams, trainers, and players in your area.
            </p>

            <div className="mt-10 flex items-center gap-x-6">
              <Button
                size="lg"
                render={
                  <Link href="/sports/soccer">
                    Browse Soccer
                  </Link>
                }
              />
              <Button
                variant="outline"
                size="lg"
                render={
                  <Link href="#features">
                    How it works
                  </Link>
                }
              />
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Card className="p-0 relative h-80 w-full max-w-lg overflow-hidden">
              <Link
                href="/sports/soccer"
                className="group absolute inset-0"
              >
                <Image
                  src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=600&h=400&fit=crop"
                  alt="Soccer"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="bg-primary text-primary-foreground backdrop-blur-sm px-4 py-1 rounded text-sm font-medium">
                      SOCCER
                    </span>
                  </div>
                </div>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};


export const HeroFeatures = () => {
  const features = [
    {
      title: "Find Local Teams",
      description: "Browse youth sports teams in your area looking for new players. Filter by sport, age group, and skill level.",
    },
    {
      title: "Connect with Trainers",
      description: "Find qualified trainers and coaches to help develop your child's skills and technique.",
    },
    {
      title: "Join Other Players",
      description: "Connect with other young players in your area for practice sessions and skill development.",
    },
  ];

  return (
    <div id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Helping families find the perfect sports opportunities for their children.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={feature.title} className="p-6">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};