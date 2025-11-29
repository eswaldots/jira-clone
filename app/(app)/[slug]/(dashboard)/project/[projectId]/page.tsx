import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";

export default async function Page({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  return (
    <>
      <DashboardHeaderHeading>Mi proyecto</DashboardHeaderHeading>
    </>
  );
}
