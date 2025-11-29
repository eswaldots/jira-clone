import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import NavView from "@/components/layout/projects/nav-view";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { getToken } from "@/lib/auth-server";
import { fetchQuery } from "convex/nextjs";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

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
  ).catch((e) => {
    console.error(e);

    redirect("/")
  });

  return (
    <>
      <header className="border-b border-border pt-4 space-y-4">
        <div className="space-y-1 px-6">
          <h1 className="tracking-tight text-muted-foreground">Projects</h1>
          <DashboardHeaderHeading className="text-xl">
            {project?.name}
          </DashboardHeaderHeading>
        </div>
        <NavView />
      </header>
      {children}
    </>
  );
}
