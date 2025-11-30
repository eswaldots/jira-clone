import { Doc } from "@/convex/_generated/dataModel";
import { ColumnDef } from "@tanstack/react-table"

export type Issue = Doc<"issue">

export const columns: ColumnDef<Issue>[] = [
  {
    accessorKey: "name",
    header: "description",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
]
