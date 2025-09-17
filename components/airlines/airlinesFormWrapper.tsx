"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { AirlineForm } from "../forms/airline-form";

interface AirlineFormWrapperProps {
  airlineId: string;
}

const AirlineFormWrapper: React.FC<AirlineFormWrapperProps> = ({ airlineId }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const name = searchParams.get('name');

  React.useEffect(() => {
    if (airlineId !== "create" && airlineId !== "update") {
      router.push("/dashboard/airlines");
    }
  }, [airlineId, router]);

  return (
    <>
      {(airlineId === "create" || airlineId === "update") && (
        <AirlineForm
          id={id}
          name={name}
        />
      )}
    </>
  );
};

export default AirlineFormWrapper;
