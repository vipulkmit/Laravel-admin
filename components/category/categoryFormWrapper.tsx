"use client";
import React from "react";
import { CategoryForm } from "../forms/category-form";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

interface CategoryFormWrapperProps {
  categoryId: string;
}

const CategoryFormWrapper: React.FC<CategoryFormWrapperProps> = ({ categoryId }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  React.useEffect(() => {
    if (categoryId !== "create" && categoryId !== "update") {
      router.push("/dashboard/category");
    }
  }, [categoryId, router]);

  return (
    <>
      {(categoryId === "create" || categoryId === "update") && (
        <CategoryForm
          id={id}
        />
      )}
    </>
  );
};

export default CategoryFormWrapper;
