import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import NavView from "@/components/layout/projects/nav-view";
import { AddPersonDialog } from "@/components/layout/projects/add-person-dialog";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { getToken } from "@/lib/auth-server";
import { fetchQuery } from "convex/nextjs";

import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ projectId: Id<"project"> }>;
  children: ReactNode;
}) {
  const { projectId } = await params;

  const token = await getToken();
  const project = await fetchQuery(
    api.project.getById,
    { projectId },
    { token }
  );

  return (
    <>
      <header className="border-b border-border pt-4 space-y-4">
        <div className="px-6">
          <h1 className="tracking-tight text-muted-foreground">Projects</h1>
          <div className="flex items-center gap-4 flex-row">
            <DashboardHeaderHeading className="text-xl">
              {project ? project?.name : <Skeleton />}
            </DashboardHeaderHeading>

            <AddPersonDialog />
          </div>
        </div>

        <NavView />
      </header>
      {children}
    </>
  );
}
