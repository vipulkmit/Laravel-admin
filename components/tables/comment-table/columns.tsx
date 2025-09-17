"use client";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";

export const columns: ColumnDef<any>[] = [
  {
    accessorKey: "avatar",
    header: "Username",
    cell: ({ row }) => {
      const imgUrl =
        row?.original?.user?.coverImageUrl !== null
          ? row?.original?.user?.profileImageUrl
          : undefined;
      return (
        <div className="flex items-center flex-wrap">
          <Image
            src={imgUrl || "/userplaceholder.jpeg"}
            onError={(e: any) => (e.target.src = "/userplaceholder.jpeg")}
            alt="icon"
            height={10}
            width={80}
            style={{ height: "42px", width: "42px", borderRadius: 100 }}
          />
          <span className="ml-[5px]">{row?.original?.user?.name}</span>
        </div>
      );
    },
  },

  {
    accessorKey: "comment",
    header: "Comment",
  },  
  // {
  //   id: "actions",
  //   header: "Action",
  //   cell: ({ row }) => <CellAction data={row.original} />,
  // },
];
