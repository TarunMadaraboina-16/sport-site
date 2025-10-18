import { PageLayout } from "@/components/layout/page-layout";
import { SoccerDirectory } from "@/components/soccer-directory";
import { getSoccerData } from "@/actions/soccer";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";

export default async function SoccerPage() {
  // Get user session
  const session = await auth.api.getSession({ headers: await headers() });

  // Fetch initial data server-side
  const initialData = await getSoccerData({ category: "all" });

  const filterOptions = {
    ageGroups: [
      "U6", "U8", "U10", "U12", "U14", "U16", "U18", "Adult"
    ],
    skillLevels: [
      "Beginner", "Intermediate", "Advanced", "All Levels"
    ],
    genders: [
      "Male", "Female", "Coed", "Both", "Other"
    ],
    trainingTypes: [
      "Individual", "Group", "Both"
    ]
  };

  return (
    <PageLayout
      title="Soccer"
      description="Connect with teams, trainers, camps, and tournaments in your area"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Sports", href: "/" },
        { label: "Soccer" }
      ]}
    >
      <SoccerDirectory
        initialData={initialData}
        initialFilterOptions={filterOptions}
        userId={session?.user?.id}
      />
    </PageLayout>
  );
}