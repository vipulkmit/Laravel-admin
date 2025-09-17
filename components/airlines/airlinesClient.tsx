'use client'
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { AirlinesState, useAirlineStore } from "@/lib/store";
import { columns } from "../tables/airlines-table/columns";

const AirlineClient = () => {
  const router = useRouter();
  const { airlines, getAirline }: any = useAirlineStore((state: AirlinesState) => ({
    airlines: state.airlines,
    getAirline: state.getAirline,
  }));

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);
  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getData(`/admin/airlines/all?limit=${limit}&page=${page}`);
      if (result?.data?.status === 200) {
        getAirline(result?.data);
        setTotalRecords(result?.data?.data?.total || 0);
        setLoading(false)
      } else if (result?.data?.status === 400) {
        getAirline([]);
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
      <div className="flex items-start justify-between">
        <Heading
          title={`${airlines?.data?.length <= 1 ? "Airline" : "Airlines"} (${airlines?.data?.total ? airlines?.data?.total : 0})`}
          description="Manage airlines"
        />
        <Button
          className="text-xs md:text-sm bg-bgPrimary hover:bg-bgPrimary text-white"
          onClick={() => router.push(`/dashboard/airlines/create`)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      <Separator />
      <DataTable
        searchKey="name"
        columns={columns}
        data={airlines?.data?.airlines || []}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
        loading={loading}
        dataLength={2}
      />
    </>
  );
};

export default AirlineClient;
