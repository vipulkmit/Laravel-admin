"use client"
import BreadCrumb from "@/components/breadcrumb";
import { UserClient } from "@/components/tables/user-tables/client";
import { users } from "@/constants/data";
import { redirect } from "next/navigation";

const breadcrumbItems = [{ title: "Users", link: "/dashboard/user" }];
export default function page() {
  const accessToken = typeof window !== "undefined" ? window.localStorage.getItem("accessToken"):null;
  if (!accessToken) {
    redirect("/")  }
    else{
  return (
    <>
      <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <UserClient data={users} />
      </div>
    </>
  );
}
}