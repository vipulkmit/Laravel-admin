import BreadCrumb from "@/components/breadcrumb";
import RoutesClient from "@/components/route/routesClient";
import React from "react";

const breadcrumbItems = [{ title: "Route", link: "/dashboard/route" }];

const Route = () => {
  return (
    <>
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <RoutesClient />
      </div>
    </>
  );
};

export default Route;
