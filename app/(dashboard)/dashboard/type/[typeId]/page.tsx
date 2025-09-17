import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import BreadCrumb from "@/components/breadcrumb";
import TypeFormWrapper from "@/components/type/typeFormWrapper";

interface SingleTypeProps {
  params: { typeId: string }
}

const SingleType: React.FC<SingleTypeProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Type", link: "/dashboard/type" },
    {
      title: params?.typeId === "create" ? "Create" : params?.typeId === "update" ? "Update" : "Information",
      link: `/dashboard/user/${params?.typeId}`,
    },];
  return (
    <>
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-4 p-5">
          <BreadCrumb items={breadcrumbItems} />
          <TypeFormWrapper
            TypeId={params.typeId}
          />
        </div>
      </ScrollArea>
    </>
  );
};

export default SingleType;
