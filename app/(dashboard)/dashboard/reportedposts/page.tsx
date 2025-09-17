import BreadCrumb from "@/components/breadcrumb";
import ReportClient from "../../../../components/tables/report/reportClient";
import React from "react";

const breadcrumbItems = [{ title: "Reports", link: "/dashboard/reportContent" }];

const Reports = () => {
  return (
    <>
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <ReportClient />
      </div>
    </>
  );
};

export default Reports;
