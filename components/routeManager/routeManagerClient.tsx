'use client'
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { RouteManagerState, useRouteManagerStore } from "@/lib/store";
import { columns } from "../tables/route-manager-table/columns";

const RouteManagerClient = () => {
  const router = useRouter();
  const { routeManages, getRouteManage }: any = useRouteManagerStore((state: RouteManagerState) => ({
    routeManages: state.routeManages,
    getRouteManage: state.getRouteManage,
  }));

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);
  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getData(`/admin/routeManager/all`);
      if (result?.data?.status === 200) {
        getRouteManage(result?.data?.data); 
        setTotalRecords(result?.data?.data?.length || 0); 
        setLoading(false);
      } else if (result?.data?.status === 400) {
        getRouteManage([]);
        setTotalRecords(0);
        setLoading(false);
      }
    } catch (error) {
      console.log('Error fetching data:', error);
      setLoading(false);
    }
  }
  
  useEffect(() => {
    fetchData();
  }, []);

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage((prev: number) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage((prev: number) => prev - 1);
    }
  };

  const handleLimitChange = (newLimit: number) => setLimit(newLimit);
  return (
    <>
      <div className="flex items-start justify-between">
        <Heading
          title={`Route Managers (${routeManages.length ? routeManages.length : 0})`}
          description="Manage Route Managers"
        />
        <Button
          className="text-xs md:text-sm bg-bgPrimary hover:bg-bgPrimary text-white"
          onClick={() => router.push(`/dashboard/routemanager/create`)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      <Separator />
      <DataTable
        searchKey="name"
        columns={columns}
        data={routeManages || []} 
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
        loading={loading}
        hidePagination={true}
        dataLength={4} 
      />
    </>
  );
};

export default RouteManagerClient;
