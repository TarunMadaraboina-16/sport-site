import Link from "next/link";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <div className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Find Youth Sports
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Connect your child with local teams, leagues, and tournaments.
            Discover opportunities for soccer, basketball, tennis, and more in your community.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button
              size="lg"
              render={
                <Link href="#sports">
                  Browse Sports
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
      title: "Discover Leagues",
      description: "Connect with organized leagues in your area. From recreational to competitive play.",
    },
    {
      title: "Join Tournaments",
      description: "Find upcoming tournaments and competitions where your child can showcase their skills.",
    },
  ];

  return (
    <div id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Helping families find the perfect sports opportunities for their children.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={feature.title} className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};