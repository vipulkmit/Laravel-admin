"use client";;
import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./cell-action";

interface RouteData {
  from: string,
  to: string,
  id: string,
}

export const columns: ColumnDef<RouteData>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "distance",
    header: "Distance (KM)",
  },
  {
    accessorKey: "totalAscent",
    header: "Total Ascent (M)",
  },
  {
    accessorKey: "unplaved",
    header: "Unpaved (%)",
  },
  {
    accessorKey: "singleTrack",
    header: "Single Track (%)",
  },
  {
    accessorKey: "averageTime",
    header: "Average Time (Days)",
  },
  {
    accessorKey: "heightPoint",
    header: "Highest Point (M)",
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated Date",
    cell: ({ getValue }) => {
      const value = getValue();
      
      const dateStr = typeof value === 'string' || value instanceof Date ? value : '';
      const date = new Date(dateStr);
      
      if (isNaN(date.getTime())) {
        return 'Invalid Date';
      }
      const dateOnly = date.toISOString().slice(0, 10); 
      return dateOnly;
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated Time",
    cell: ({ getValue }) => {
      const value = getValue();
      
      const dateStr = typeof value === 'string' || value instanceof Date ? value : '';
      const date = new Date(dateStr);
      
      if (isNaN(date.getTime())) {
        return 'Invalid Date';
      }
      
      const hours = String(date.getUTCHours()).padStart(2, '0');
      const minutes = String(date.getUTCMinutes()).padStart(2, '0');
      
      return `${hours}:${minutes}`;
    },
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
