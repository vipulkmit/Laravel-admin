"use client";
import React from "react";
import { CreditForm } from "../forms/credit-form";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

interface CreditFormWrapperProps {
  creditId: string;
}

const CreditFormWrapper: React.FC<CreditFormWrapperProps> = ({ creditId }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  React.useEffect(() => {
    if (creditId !== "create" && creditId !== "update") {
      router.push("/dashboard/credits");
    }
  }, [creditId, router]);

  return (
    <>
      {(creditId === "create" || creditId === "update") && (
        <CreditForm
          id={id}
        />
      )}
    </>
  );
};

export default CreditFormWrapper;

