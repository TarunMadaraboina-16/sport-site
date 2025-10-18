import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "./ui/card";

export const Hero = () => {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <div className="px-8 py-24 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Main Hero Text */}
          <div className="mb-8 text-center">
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-4">
              <span className="block">
                FIND YOUR{" "}
                <Avatar className="inline-flex w-20 h-20 md:w-24 md:h-24 bg-primary align-text-bottom translate-y-1 relative">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                  </AvatarFallback>
                </Avatar>{" "}
                PERFECT
              </span>
            </h1>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-4">
              <span className="block">
                TEAM WITH{" "}
                <span className="inline-block ml-2 mr-5 rounded-3xl overflow-hidden w-40 h-20 md:w-56 md:h-28 align-text-bottom translate-y-2 bg-gradient-to-r from-primary/20 to-primary/10">
                </span>
              </span>
            </h1>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              <span className="block">
                ALL{" "}
                <Avatar className="inline-flex w-20 h-20 md:w-24 md:h-24 bg-yellow-300 align-text-bottom translate-y-1">
                  <AvatarFallback className="bg-yellow-300 text-black">
                  </AvatarFallback>
                </Avatar>{" "}
                YOUR PASSION
              </span>
            </h1>
          </div>

          {/* Sport Cards */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 mt-12 md:mt-20 justify-center">
            {/* Soccer Card */}
            <Link href="/sports/soccer" className="flex-1">
              <div className="bg-primary rounded-3xl p-6 flex items-center justify-between hover:opacity-90 transition-opacity">
                <div>
                  <p className="text-xs font-bold text-primary-foreground/70 mb-2">
                    AVAILABLE NOW
                  </p>
                  <p className="text-2xl font-black text-primary-foreground">SOCCER</p>
                </div>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full w-12 h-12"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a10 10 0 0 0 0 20M2 12h20" />
                  </svg>
                </Button>
              </div>
            </Link>

            {/* Fitness Card */}
            <Link href="/sports/fitness" className="flex-1">
              <div className="bg-purple-500 rounded-3xl p-6 flex items-center justify-between hover:opacity-90 transition-opacity">
                <div>
                  <p className="text-xs font-bold text-white/70 mb-2">
                    AVAILABLE NOW
                  </p>
                  <p className="text-2xl font-black text-white">FITNESS</p>
                </div>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full w-12 h-12"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 7V3m12 4V3M4 12h16M5 8h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
                  </svg>
                </Button>
              </div>
            </Link>

            {/* Coming Soon Card */}
            <div className="flex-1 opacity-60">
              <div className="bg-lime-400 rounded-3xl p-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-black/70 mb-2">
                    COMING SOON
                  </p>
                  <p className="text-2xl font-black text-black">MORE SPORTS</p>
                </div>
                <Button
                  variant="secondary"
                  size="icon"
                  className="rounded-full w-12 h-12"
                  disabled
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 8v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                  </svg>
                </Button>
              </div>
            </div>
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
      bgColor: "bg-primary",
      textColor: "text-primary-foreground",
      descColor: "text-primary-foreground/80"
    },
    {
      title: "Connect with Trainers",
      description: "Find qualified trainers and coaches to help develop skills and technique across multiple sports.",
      bgColor: "bg-purple-500",
      textColor: "text-white",
      descColor: "text-white/80"
    },
    {
      title: "Discover Camps & Tournaments",
      description: "Find upcoming camps and tournaments in your area to take your game to the next level.",
      bgColor: "bg-lime-400",
      textColor: "text-black",
      descColor: "text-black/70"
    },
  ];

  return (
    <div id="features" className="pt-8 pb-24 sm:pt-12 sm:pb-32 px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Helping families find the perfect sports opportunities for their children.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={feature.title} className={`${feature.bgColor} rounded-3xl p-6`}>
              <div className={`w-12 h-12 bg-black/10 rounded-full flex items-center justify-center text-xl font-black mb-4 ${feature.textColor}`}>
                {index + 1}
              </div>
              <h3 className={`text-xl font-black mb-3 ${feature.textColor}`}>{feature.title}</h3>
              <p className={feature.descColor}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};