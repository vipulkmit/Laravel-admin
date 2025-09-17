import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import BreadCrumb from "@/components/breadcrumb";
import AirlineFormWrapper from "@/components/airlines/airlinesFormWrapper";

interface SingleAirlineProps {
  params: { airlineId: string }
}

const SingleAirline: React.FC<SingleAirlineProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Airline", link: "/dashboard/airlines" },
    {
      title: params?.airlineId === "create" ? "Create" : params?.airlineId === "update" ? "Update" : "Information",
      link: `/dashboard/user/${params?.airlineId}`,
    },];
  return (
    <>
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-4 p-5">
          <BreadCrumb items={breadcrumbItems} />
          <AirlineFormWrapper
            airlineId={params.airlineId}
          />
        </div>
      </ScrollArea>
    </>
  );
};

export default SingleAirline;
