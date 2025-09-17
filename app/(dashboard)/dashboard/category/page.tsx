import BreadCrumb from "@/components/breadcrumb";
import CategoryClient from "@/components/category/categoryClient";
import React from "react";

const breadcrumbItems = [{ title: "Category", link: "/dashboard/category" }];

const Category = () => {
  return (
    <>
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <CategoryClient />
      </div>
    </>
  );
};

export default Category;
