import { Checkbox } from "@/components/ui/checkbox";
import { Doc } from "@/convex/_generated/dataModel";
import { ColumnDef } from "@tanstack/react-table";
import { User } from "better-auth";

export type Issue = Doc<"issue"> & { state: Doc<"state">; createdBy: User };

export const columns: ColumnDef<Issue>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Summary",
  },
  {
    accessorKey: "state",
    header: "Status",
    cell: ({ row }) => {
      const { state } = row.original;

      return (
        <div
          style={{ backgroundColor: state.color }}
          className="px-1 py-0.5 rounded-xs uppercase w-fit text-xs font-semibold text-background"
        >
          {state.name}
        </div>
      );
    },
  },
  {
    accessorKey: "startDate",
    header: "Start date",
    cell: ({ row }) => {
      const { startDate } = row.original;

      return (
        <span>{startDate ? new Date(startDate).toDateString() : "-"}</span>
      );
    },
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => {
      const { priority } = row.original;

      return <span className="capitalize">{priority}</span>;
    },
  },
  {
    accessorKey: "targetDate",
    header: "Target date",
    cell: ({ row }) => {
      const { targetDate } = row.original;

      return (
        <span>{targetDate ? new Date(targetDate).toDateString() : "-"}</span>
      );
    },
  },
  {
    accessorKey: "reporter",
    header: "Reporter",
    cell: ({ row }) => {
      const { createdBy } = row.original;

      return (
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-secondary size-6 font-medium flex items-center justify-center text-xs">
            {createdBy.name.charAt(0)}
          </div>
          <h1>{createdBy.name}</h1>
        </div>
      );
    },
  },
];
