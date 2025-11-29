"use client";

import { Input } from "@/components/ui/input";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

export default function Page() {
  const issues = useQuery(api.issue.list, { search: undefined });

  return <div className="px-6 py-4">
    <Input className="w-64" placeholder="Search list" />

    <div className="my-4">
      {JSON.stringify(issues)}
    </div>
  </div>;
}
