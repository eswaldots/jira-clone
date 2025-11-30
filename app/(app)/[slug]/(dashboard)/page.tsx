"use client";

import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import {
  Item,
  ItemDescription,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { authClient } from "@/lib/auth-client";
import { motion } from "motion/react";
import { useQuery } from "convex/react";
import { ShieldAlertIcon } from "lucide-react";
import Link from "next/link";

export default function Page() {
  const { data, error } = authClient.useActiveOrganization();

  const projects = useQuery(api.project.get, {
    organizationId: data?.id ?? "",
  });

  return (
    <>
      <div className="px-12 py-8">
        <DashboardHeaderHeading>For you</DashboardHeaderHeading>
        <Separator className="my-6" />
        <DashboardHeaderHeading className="text-xl font-medium lg:font-medium">
          Recommended spaces
        </DashboardHeaderHeading>

        <div className="flex items-center my-6 gap-3">
          {projects ? (
            projects?.map((project) => {
              return <Project {...project} key={project._id} />;
            })
          ) : (
            <>
              <ProjectSkeleton />
              <ProjectSkeleton />
              <ProjectSkeleton />
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Project(project: Doc<"project">) {
  const { data } = authClient.useActiveOrganization();

  return (
    <Link
      href={`/${data?.slug}/project/${project._id}/list`}
      className="w-full"
    >
      <Item
        className="flex flex-col items-start w-full max-w-72 hover:bg-secondary"
        variant="muted"
      >
        <ItemMedia variant="icon">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ShieldAlertIcon />
          </motion.div>
        </ItemMedia>
        <ItemHeader className="flex flex-col items-start gap-0">
          <ItemTitle className="text-base tracking-tight font-medium">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {project.name}
            </motion.div>
          </ItemTitle>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ItemDescription className="text-sm tracking-tight">
              Created at {new Date(project.createdAt).toLocaleString()}
            </ItemDescription>
          </motion.div>
        </ItemHeader>
      </Item>
    </Link>
  );
}

function ProjectSkeleton() {
  return (
    <Item className="flex flex-col items-start w-full max-w-72" variant="muted">
      <ItemMedia variant="icon">
        <Skeleton className="size-5" />
      </ItemMedia>
      <ItemHeader className="flex flex-col items-start gap-1">
        <ItemTitle className="text-base tracking-tight font-medium">
          <Skeleton className="h-4 w-36" />
        </ItemTitle>
        <div className="text-sm tracking-tight flex items-center gap-1 text-muted-foreground">
          <p>Created at</p> <Skeleton className="h-3 w-24" />
        </div>
      </ItemHeader>
    </Item>
  );
}
