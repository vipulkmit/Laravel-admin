import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import BreadCrumb from "@/components/breadcrumb";
import RouteManagerFormWrapper from "@/components/routeManager/routeManagerFormWrapper";

interface SingleCategoryProps {
  params: { routeManagerId: string }
}

const SingleRouteManager: React.FC<SingleCategoryProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Route Manager", link: "/dashboard/routemanager" },
    {
      title: params?.routeManagerId === "create" ? "Create" : params?.routeManagerId === "update" ? "Update" : "Information",
      link: `/dashboard/user/${params?.routeManagerId}`,
    },];
  return (
    <>
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <BreadCrumb items={breadcrumbItems} />
          <RouteManagerFormWrapper
            routeManagerId={params.routeManagerId}
          />
        </div>
      </ScrollArea>
    </>
  );
};

export default SingleRouteManager;
