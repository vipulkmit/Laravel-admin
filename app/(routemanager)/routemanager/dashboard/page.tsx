'use client';
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { getRouteManagerData } from "@/apiConfig/interceptors";
import { SingleManagerState, useSingleManagerStore } from "@/lib/store";
import { Heading } from "@/components/ui/heading";
import { DataTable } from "@/components/ui/data-table";
import { columns } from "@/components/tables/single-manager-tables/columns";
import BreadCrumb from "@/components/breadcrumb";

const breadcrumbItems = [{ title: "Route", link: "/routemanager/dashboard" }];

const Page = () => {
  const { getSingleManager, singleManages }: any = useSingleManagerStore((state: SingleManagerState) => ({
    getSingleManager: state.getSingleManager,
    singleManages: state.singleManages,
  }));

  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit, setLimit] = useState(100);
  const [loading, setLoading] = useState(true);
  
  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getRouteManagerData(`/route-manager/tracking-route`);
      if (result.status === 200) {
        getSingleManager(result?.data)
        setTotalRecords(result?.data?.data?.total);
        setLoading(false)
      } else if (result?.data?.status === 400) {
        setTotalRecords(0);
      }
    } catch (error) {
      console.log("error >>>", error);
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchData();
  }, [limit, page]);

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
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
       <div className="flex items-start justify-between">
        <Heading
          title={`Routes (${singleManages?.length
            || 0
          })`}
          description="Manage routes"
        />

      </div>
      <Separator />
      <DataTable 
        searchKey="name" 
        columns={columns} 
        data={singleManages || []}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        hidePagination={true}
        setPage={setPage}
        loading={loading}
        dataLength={10}
      />
      </div>
    </>
  );
};

export default Page;
