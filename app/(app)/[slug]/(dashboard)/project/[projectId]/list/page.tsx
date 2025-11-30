"use client";

import IssueForm from "@/components/layout/projects/issue/issue-form";
import { columns } from "@/components/layout/projects/list/columns";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Item } from "@/components/ui/item";
import { api } from "@/convex/_generated/api";
import TokenDialog from "@/features/account/components/token-form";
import { useQuery } from "convex/react";
import { KeyIcon, List } from "lucide-react";

export default function Page() {
  const issues = useQuery(api.issue.list, { search: undefined });

  return (
    <div className="px-6 py-4">
      <Input className="w-64 h-8" placeholder="Search list" />

      <div className="my-4">
        {issues && issues?.length === 0 ? (
          <Item variant="outline">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <List />
                </EmptyMedia>
                <EmptyTitle>View your work in a list</EmptyTitle>
                <EmptyDescription>
                  Manage and sort all your work into a single list that can be
                  easily scanned and sorted by category.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm">Create work item</Button>
                  </DialogTrigger>

                  <DialogContent className="max-h-[80vh] overflow-y-scroll">
                    <DialogTitle>Create new work item</DialogTitle>
                    <div className="my-4">
                      <IssueForm />
                    </div>
                  </DialogContent>
                </Dialog>
              </EmptyContent>
            </Empty>
          </Item>
        ) : issues ? (
          <DataTable columns={columns} data={issues} />
        ) : (
          <h1>Loading</h1>
        )}
      </div>
    </div>
  );
}
