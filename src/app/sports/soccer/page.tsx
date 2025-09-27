import { PageLayout } from "@/components/layout/page-layout";
import { SoccerDirectory } from "@/components/soccer-directory";
import { getSoccerData, getFilterOptions } from "@/actions/soccer";

export default async function SoccerPage() {
  // Fetch initial data server-side
  const [initialData, filterOptions] = await Promise.all([
    getSoccerData({ category: "all" }),
    getFilterOptions()
  ]);

  return (
    <PageLayout
      title="Soccer"
      description="Connect with teams, players, and trainers in your area"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Sports", href: "/sports" },
        { label: "Soccer" }
      ]}
    >
      <SoccerDirectory
        initialData={initialData}
        initialFilterOptions={filterOptions}
      />
    </PageLayout>
  );
}