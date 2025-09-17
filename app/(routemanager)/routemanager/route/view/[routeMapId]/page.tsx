import BreadCrumb from "@/components/breadcrumb";
import { ScrollArea } from "@/components/ui/scroll-area";
import dynamic from "next/dynamic";
import React from "react";

const MapViewComp = dynamic(() => import('@/components/singleManagerRoute/mapViewComp'), {
  ssr: false,
});

interface ViewMapPageProps {
  params: { routeMapId: string }
}

const ViewMapPage: React.FC<ViewMapPageProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Route", link: "/routemanager/dashboard" },
    { title: "View", link: `/routemanager/route/view/${params.routeMapId}` }
  ];

  return (
    <>
      <ScrollArea className="h-100vh ">
        <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
          <BreadCrumb items={breadcrumbItems} />
          <div className="w-[91vw] lg:w-full ">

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
