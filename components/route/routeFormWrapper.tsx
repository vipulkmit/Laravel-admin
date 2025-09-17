"use client";;
import React, { useEffect, useState } from "react";
import { RouteForm } from "../forms/route-form";
import BreadCrumb from "../breadcrumb";
import { getData } from "../../apiConfig/interceptors";
import NotFound from "@/app/not-found";

interface RouteFormWrapperProps {
  routeId: string;
}

const RouteFormWrapper: React.FC<RouteFormWrapperProps> = ({ routeId }) => {
  const [routeData, setRouteData] = useState<any>({});
  console.log(routeData?.isOpenRoute)

  const getRouteDataById = async () => {
    try {
      const response = await getData("/admin/tracking-route/" + routeId);
      if (response?.data?.status === 200) {
        setRouteData(response?.data?.data);
      }
    } catch (error) { }
  };
  const breadcrumbItems = [
    { title: "Route", link: "/dashboard/route" },
    { title: "Create", link: "/dashboard/user/create" },
  ];

  const breadcrumbEditItem = [
    { title: "Route", link: "/dashboard/route" },
    { title: "Edit", link: `/dashboard/user/${routeId}` },
  ];
  useEffect(() => {
    if (routeId) {
      getRouteDataById();
    }
  }, [routeId]);

  return (
    <>
      {routeId !== "new" ? <BreadCrumb items={breadcrumbEditItem} /> : <BreadCrumb items={breadcrumbItems} />}
      {
        routeData?.isOpenRoute ? (
          <NotFound />
        ) : (
          routeData && (
            <RouteForm
              initialData={routeData}
              key={null}
              routeId={routeId}
            />
          )
        )
      }

    </>
  );
};

export default RouteFormWrapper;
