"use client";

import { cn } from "@/lib/utils";
import { Kanban, List } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export default function NavView() {
  const { slug, projectId } = useParams();
  const pathname = usePathname();

  return (
    <div className="px-6 flex items-center gap-3">
      <Link
        href={`/${slug}/project/${projectId}/list`}
        className={cn(
          "flex justify-center items-center gap-2 py-1 px-1 w-fit border-b-2 border-transparent hover:border-primary hover:text-primary text-muted-foreground",
          pathname === `/${slug}/project/${projectId}/list` &&
            "border-primary text-primary"
        )}
      >
        <List className="size-4" />
        <h1 className="font-medium text-sm">List</h1>
      </Link>
      <Link
        href={`/${slug}/project/${projectId}/board`}
        className={cn(
          "flex justify-center items-center gap-2 py-1 px-1 w-fit border-b-2 border-transparent hover:border-primary hover:text-primary text-muted-foreground",
          pathname === `/${slug}/project/${projectId}/board` &&
            "border-primary text-primary"
        )}
      >
        <Kanban className="size-4" />
        <h1 className="font-medium text-sm">Board</h1>
      </Link>
    </div>
  );
}
