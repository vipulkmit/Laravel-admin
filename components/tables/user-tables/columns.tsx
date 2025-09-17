"use client";;
import { ColumnDef } from "@tanstack/react-table";
import { EyeIconPageNavigate, StatusDropdown } from "./cell-action";
import { User } from "@/constants/data";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import Image from "next/image";

export const columns: ColumnDef<User>[] = [
  {
    id: "profileAndUsername",
    header: "Username",
    cell: ({ row }) => (
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap"}}>
        <Avatar>
          <AvatarImage src={row.original.profileImageUrl || ""} />
          <AvatarFallback>
            <Image
              height={50}
              width={50}
              src="/userplaceholder.jpeg"
              alt="user"
              // style={{
              //   filter: "brightness(3.5)",
              // }}
            />
          </AvatarFallback>
        </Avatar>
        <span className="ml-[5px]">{row.original.name}</span>
      </div>
    ),
  },
  {
    accessorKey: "coverImageUrl",
    header: "Cover Image",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "age",
    header: "Age",
    cell: ({ row }:any) => {
      return (
        <>
          <p>{row.original.age > 0 && row.original.age}</p>
        </>
      );
    },
  },
  {
    accessorKey: "from",
    header: "From",
  },
  {
    accessorKey: "address",
    header: "Current Location",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      return (
        <>
          <div className="flex justify-between items-center flex-wrap">
            <StatusDropdown status={row.original} />
            <EyeIconPageNavigate id={row.original.id}/>
          </div>
        </>
      );
    },
  },
];
