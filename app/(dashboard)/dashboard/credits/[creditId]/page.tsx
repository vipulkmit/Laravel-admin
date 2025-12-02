import BreadCrumb from "@/components/breadcrumb";
import CreditFormWrapper from "@/components/credits/creditFormWrapper";
import { ScrollArea } from "@/components/ui/scroll-area";
import React from "react";

interface SingleCreditProps {
  params: { creditId: string };
}

const SingleCredit: React.FC<SingleCreditProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Credits", link: "/dashboard/credits" },
    {
      title: params?.creditId === "create" ? "Create" : params?.creditId === "update" ? "Update" : "Information",
      link: `/dashboard/credits/${params?.creditId}`,
    },
  ];
  return (
    <>
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-4 p-5">
          <BreadCrumb items={breadcrumbItems} />
          <CreditFormWrapper
            creditId={params.creditId}
          />
        </div>
      </ScrollArea>
    </>
  );
};

export default SingleCredit;

