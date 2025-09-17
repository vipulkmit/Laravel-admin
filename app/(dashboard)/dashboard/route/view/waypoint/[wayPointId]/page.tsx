'use client'
import BreadCrumb from "@/components/breadcrumb";
import { useWayPointStore, WayPointState } from "@/lib/store";
import dynamic from "next/dynamic";

const WayPointClient = dynamic(() => import('@/components/way-point/index'), {
  ssr: false,
});

interface ViewMapPageProps {
  params: { routeMapId: string }
}

const Waypoint : React.FC<ViewMapPageProps> = ({ params }) => {
  const { waypoints }: any = useWayPointStore((state: WayPointState) => ({
    waypoints: state.waypoints,
  }));

  const breadcrumbItems = [
    { title: "Route", link: "/dashboard/route" },
    { title: "View", link: `/dashboard/route/view/${waypoints?.routeId}` },
    { title: "Waypoint", link: `/dashboard/route/view/${params.routeMapId}` }
  ];

  return (
    <>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <WayPointClient />
      </div>
    </>
  );
};

export default Waypoint;
