import { useEffect, useState } from "react";
import { getRouteManagerData } from "@/apiConfig/interceptors";
import { DataTable } from "../ui/data-table";
import { columns } from "../tables/waypoint-table-route/columns";
import { useWayPointStore, WayPointState } from "@/lib/store";

const ManagerWayPointClient = ({ routeId }: any) => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const { waypoints, getWaypoints }: any = useWayPointStore((state: WayPointState) => ({
    waypoints: state.waypoints,
    getWaypoints: state.getWaypoints,
  }));

  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getRouteManagerData(`/route-manager/way-points/${routeId}`);
      if (result?.status === 200) {
        getWaypoints(result?.data);
        setTotalRecords(result?.data?.total);
      } else {
        getWaypoints([]);
        setTotalRecords(0);
      }
    } catch (error) {
      console.error("Error fetching waypoints:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [limit, page]);

  useEffect(() => {
    if (limit) {
      setPage(1);
    }
  }, [limit]);

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage((prev: number) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleLimitChange = (selectedLimit: number) => {
    setLimit(selectedLimit);
  };

  return (
    <>
      <div className="rounded-lg overflow-hidden bg-muted/50 dark-shadow mb-[10px] max-[767px]:w-full max-[767px]:order-1 max-[767px]:mt-[20px] pt-0 p-3 ">
        <h1 className="text-center font-bold text-2xl py-2">Way Points</h1>
        <DataTable
          searchKey="name"
          columns={columns}
          data={waypoints?.WayPoint || []}
          handleLimitChange={handleLimitChange}
          totalPages={totalPages || 1}
          page={page}
          hidePagination={true}
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
          setPage={setPage}
        />
      </div>
    </>
  );
};

export default ManagerWayPointClient;
