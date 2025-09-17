'use client'
import BreadCrumb from "@/components/breadcrumb";
import { useWayPointStore, WayPointState } from "@/lib/store";
import dynamic from "next/dynamic";

const ManagerWayPointClient = dynamic(() => import('@/components/way-point-comment-manager/index'), {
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
    { title: "Route", link: "/routemanager/dashboard" },
    { title: "View", link: `/routemanager/route/view/${waypoints?.routeId}` },
    { title: "Waypoint", link: `/routemanager/route/view/${params?.routeMapId}` }
  ];

  return (
    <>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <ManagerWayPointClient />
      </div>
    </>
  );
};

export default Waypoint;
