"use client";;
import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./cell-action";

interface ColumnData {
  from: string,
  to: string,
  id: string,
  data: any;    
}

export const columns: ColumnDef<ColumnData>[] = [
  {
    accessorKey: "way_types.name",
    header: "Way Type",
  },
  {
    accessorKey: "user.name",
    header: "Creator Name",
  },
  {
    accessorKey: "lat",
    header: "Latitude",
  },
  {
    accessorKey: "lon",
    header: "Longitude",
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
