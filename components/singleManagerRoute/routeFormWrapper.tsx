"use client";;
import React, { useEffect, useState } from "react";
import BreadCrumb from "../breadcrumb";
import { getRouteManagerData } from "../../apiConfig/interceptors";
import NotFound from "@/app/not-found";
import { ManagerRouteForm } from "../forms/single-route-form";

interface RouteFormWrapperProps {
  routeId: string;
}

const SingleRouteFormWrapper: React.FC<RouteFormWrapperProps> = ({ routeId }) => {
  const [routeData, setRouteData] = useState<any>({});

  const getRouteDataById = async () => {
    try {
      const result = await getRouteManagerData(`/route-manager/tracking-route/${routeId}`);
      if (result?.status === 200) {
        setRouteData(result?.data);
      } else if (result?.status === 400) {
        // Handle error case
      }
    } catch (error) { }
  };
  const breadcrumbItems = [
    { title: "Route", link: "/routemanager/dashboard" },
    { title: "Create", link: "/dashboard/user/create" },
  ];

  const breadcrumbEditItem = [
    { title: "Route", link: "/routemanager/dashboard" },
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
            <ManagerRouteForm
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

export default SingleRouteFormWrapper;
