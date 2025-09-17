"use client";;
import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./cell-action";

interface RouteData {
  from: string,
  to: string,
  id: string,
  isBlocked: boolean,
}

export const columns: ColumnDef<RouteData>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "phoneNo",
    header: "Phone Number",
  },
  
  {
    id: "actions",
    header: "Status",
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
