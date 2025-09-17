"use client";
import { ColumnDef } from "@tanstack/react-table";
import { CellAction } from "./cell-action";
import Image from "next/image";

export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "wayCategoriesId",
    header: "Category",
    cell: ({ row }) => <div>
      {row.original.wayCategories?.name}  </div>
  },
  {
    accessorKey: "iconUrl",
    header: "Icon",
    cell: ({ row }) => <div>
      <Image src={row?.original?.iconUrl?.includes("amazonaws") ? row?.original?.iconUrl : "/placeholder.webp" } onError={(e: any) => e.target.src = "/placeholder.webp"} alt="icon" height={10} width={80} style={{height: "42px", width: "43px", borderRadius: 100}}  />
    </div>
  },
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => <CellAction data={row.original} />,
  },
];
