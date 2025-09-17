"use client";;
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "user.name",
    header: "Name",
  },
  {
    accessorKey: "feedback",
    header: "Feedback",
  },
];
