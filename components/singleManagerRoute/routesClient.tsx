'use client';
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { columns } from "../tables/route-tables/columns";
import { RouteState, useRouteStore } from "@/lib/store";

const RoutesClient = () => {
  const router = useRouter();

  const { routes }: any = useRouteStore((state: RouteState) => ({
    routes: state.routes,
    limit: state.limit,
    page: state.page,
    totalRecords: state.totalRecords,
    handleNextPage: state.handleNextPage,
    handlePrevPage: state.handlePrevPage,
  }));
  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit, setLimit] = useState(100);
  const [loading, setLoading] = useState(true);
  
  const totalPages = Math.ceil(totalRecords / limit);

  useEffect(() => {
    if (limit) {
      setPage(1)
    }
  }, [limit])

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

  const handleLimitChange = (limit: any) => setLimit(limit);
 
  return (
    <>
       <div className="flex items-start justify-between">
        <Heading
          title={`Routes (${routes?.total
            || 0
          })`}
          description="Manage routes"
        />
        <Button
          className="text-xs md:text-sm bg-bgPrimary hover:bg-bgPrimary text-white"
          onClick={() => router.push(`/dashboard/route/new`)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      <Separator />
      <DataTable 
        searchKey="name" 
        columns={columns} 
        data={routes?.routes || []}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
        loading={loading}
        dataLength={8}
      />
    </>
  );
};

export default RoutesClient;
