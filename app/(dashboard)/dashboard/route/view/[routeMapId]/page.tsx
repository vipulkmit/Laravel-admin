import BreadCrumb from "@/components/breadcrumb";
import { ScrollArea } from "@/components/ui/scroll-area";
import dynamic from "next/dynamic";
import React from "react";

const MapViewComp = dynamic(() => import('@/components/route/mapViewComp'), {
  ssr: false,
});

interface ViewMapPageProps {
  params: { routeMapId: string }
}

const ViewMapPage : React.FC<ViewMapPageProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Route", link: "/dashboard/route" },
    { title: "View", link: `/dashboard/route/view/${params.routeMapId}` }
  ];

  return (
    <>
      <ScrollArea className="h-100vh !overflow-auto">
        <div className="flex-1 p-5">
          <BreadCrumb items={breadcrumbItems} />
          {/* <RouteFormWrapper 
          routeId={params.routeId}
        /> */}
        <div className="w-[91vw] ">

        <MapViewComp 
          routeId={params.routeMapId}
        />
        </div>
        </div>
      </ScrollArea>
    </>
  );
};

export default ViewMapPage;
