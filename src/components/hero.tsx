import Link from "next/link";
import { Card } from "@/components/ui/card";
import Image from "next/image";

const AVAILABLE_SPORTS = [
  {
    name: "Soccer",
    href: "/sports/soccer",
    image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=600&h=400&fit=crop",
  },
  {
    name: "Fitness",
    href: "/sports/fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
  },
];

const COMING_SOON_SPORTS = [
  {
    name: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
  },
  {
    name: "Baseball",
    image: "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?w=600&h=400&fit=crop",
  },
  {
    name: "Lacrosse",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop",
  },
  {
    name: "Tennis",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&h=400&fit=crop",
  },
];

export const Hero = () => {
  return (
    <div className="bg-background pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Find Youth Sports
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Connect with teams, trainers, camps, and tournaments in your area
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Available Now</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {AVAILABLE_SPORTS.map((sport) => (
              <Card key={sport.name} className="p-0 relative h-80 overflow-hidden group">
                <Link href={sport.href} className="absolute inset-0">
                  <Image
                    src={sport.image}
                    alt={sport.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="bg-primary text-primary-foreground backdrop-blur-sm px-4 py-2 rounded text-lg font-medium">
                        {sport.name.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Coming Soon</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMING_SOON_SPORTS.map((sport) => (
              <Card key={sport.name} className="p-0 relative h-64 overflow-hidden opacity-60">
                <div className="absolute inset-0">
                  <Image
                    src={sport.image}
                    alt={sport.name}
                    fill
                    className="object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/80 backdrop-blur-sm px-6 py-3 rounded-lg transform -rotate-12">
                        <span className="text-white text-xl font-bold">COMING SOON</span>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className="bg-muted text-muted-foreground backdrop-blur-sm px-3 py-1 rounded text-sm font-medium">
                        {sport.name.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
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
      description: "Browse youth sports teams in your area. Filter by sport, age group, and skill level to find the perfect fit.",
    },
    {
      title: "Connect with Trainers",
      description: "Find qualified trainers and coaches to help develop skills and technique across multiple sports.",
    },
    {
      title: "Discover Camps & Tournaments",
      description: "Find upcoming camps and tournaments in your area to take your game to the next level.",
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