"use client";
import React from "react";
import { TypeForm } from "../forms/type-form";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

interface TypeFormWrapperProps {
  TypeId: string;
}

const TypeFormWrapper: React.FC<TypeFormWrapperProps> = ({ TypeId }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  React.useEffect(() => {
    if (TypeId !== "create" && TypeId !== "update") {
      router.push("/dashboard/type");
    }
  }, [TypeId, router]);

  return (
    <>
      {(TypeId === "create" || TypeId === "update") && (
        <TypeForm
          id={id}
        />
      )}
    </>
  );
};

export default TypeFormWrapper;
