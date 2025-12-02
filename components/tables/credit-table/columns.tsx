"use client";
import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./cell-action";

export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "title",
    header: "Name",
  },
  {
    accessorKey: "description",
    header: "Reason for credit",
    cell: ({ row }) => (
      <div className="max-w-[300px] truncate">
        {row.original.description || "-"}
      </div>
    ),
  },
   {
      id: "actions",
      header: "Action",
      cell: ({ row }) => <CellAction data={row.original} />,
   },
];

