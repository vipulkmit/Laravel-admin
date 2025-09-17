import AirlineClient from "@/components/airlines/airlinesClient";
import BreadCrumb from "@/components/breadcrumb";
import React from "react";

const breadcrumbItems = [{ title: "Airline", link: "/dashboard/airlines" }];

const Airline = () => {
  return (
    <>
      <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <AirlineClient />
      </div>
    </>
  );
};

export default Airline;
