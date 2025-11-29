import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import { Separator } from "@/components/ui/separator";

export async function generateMetadata() {
  // Fetch data based on slug if needed
  return {
    title: `For you`,
  };
}

export default function Page() {
  return (
    <>
      <DashboardHeaderHeading>For you</DashboardHeaderHeading>
      <Separator className="my-6" />
      <DashboardHeaderHeading className="text-xl font-medium lg:font-medium">Recommended spaces</DashboardHeaderHeading>
    </>
  )
}
