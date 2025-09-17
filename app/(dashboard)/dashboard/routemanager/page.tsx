import BreadCrumb from "@/components/breadcrumb";
import RouteManagerClient from "@/components/routeManager/routeManagerClient";
import React from "react";

const breadcrumbItems = [{ title: "Route Manager", link: "/dashboard/routemanager" }];

const Route = () => {
  return (
    <>
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <RouteManagerClient />
      </div>
    </>
  );
};

export default Route;