import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import BreadCrumb from "@/components/breadcrumb";
import CategoryFormWrapper from "@/components/category/categoryFormWrapper";

interface SingleCategoryProps {
  params: { categoryId: string }
}

const SingleCategory: React.FC<SingleCategoryProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Category", link: "/dashboard/category" },
    {
      title: params?.categoryId === "create" ? "Create" : params?.categoryId === "update" ? "Update" : "Information",
      link: `/dashboard/user/${params?.categoryId}`,
    },];
  return (
    <>
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-4 p-5">
          <BreadCrumb items={breadcrumbItems} />
          <CategoryFormWrapper
            categoryId={params.categoryId}
          />
        </div>
      </ScrollArea>
    </>
  );
};

export default SingleCategory;
