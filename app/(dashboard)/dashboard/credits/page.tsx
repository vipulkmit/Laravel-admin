import BreadCrumb from "@/components/breadcrumb";
import CreditsClient from "@/components/credits/creditsClient";
import React from "react";

const breadcrumbItems = [{ title: "Credits", link: "/dashboard/credits" }];

const Credits = () => {
  return (
    <>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <CreditsClient />
      </div>
    </>
  );
};

export default Credits;

