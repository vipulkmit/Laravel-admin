"use client";
import React from "react";
import { RouteManagerForm } from "../forms/route-manager-form";
import { useSearchParams } from "next/navigation";

interface CategoryFormWrapperProps {
  routeManagerId: string;
}

const RouteManagerFormWrapper: React.FC<CategoryFormWrapperProps> = ({ routeManagerId }) => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  return (
    <>
        <RouteManagerForm id={id} />
    </>
  );
};

export default RouteManagerFormWrapper;
