import BreadCrumb from "@/components/breadcrumb";
import TypesClient from "@/components/type/typeClient";
import React from "react";

const breadcrumbItems = [{ title: "Type", link: "/dashboard/type" }];

const Types = () => {
  return (
    <>
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <TypesClient />
      </div>
    </>
  );
};

export default Types;
