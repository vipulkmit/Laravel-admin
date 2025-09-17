"use client";
import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./cell-action";

interface ColumnData {
  from: string,
  to: string,
  id: string,
}

export const columns: ColumnDef<ColumnData>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
