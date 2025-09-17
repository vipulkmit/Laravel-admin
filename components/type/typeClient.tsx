'use client'
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { TypeState, useTypeStore } from "@/lib/store";
import { columns } from "../tables/type-table/columns";

const TypeClient = () => {
  const router = useRouter();
  const { types, getType }: any = useTypeStore((state: TypeState) => ({
    types: state.types,
    getType: state.getType,
  }));
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const totalPages = Math.ceil(totalRecords / limit);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const result = await getData(`/admin/way-types/all?limit=${limit}&page=${page}`);
      if (result.data.status === 200) {
        getType(result?.data?.data);
        setTotalRecords(result?.data?.data?.total);
        setLoading(false)
      } else if (result?.data?.status === 400) {
        getType([]);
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
          title={`Types (${types?.total ? types?.total : 0})`}
          description="Manage types"
        />
        <Button
          className="text-xs md:text-sm bg-bgPrimary hover:bg-bgPrimary text-white"
          onClick={() => router.push(`/dashboard/type/create`)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      <Separator />
      <DataTable 
        searchKey="name" 
        columns={columns} 
        data={types?.wayTypes || []}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
        loading={loading}
        dataLength={4}
      />
    </>
  );
};

export default TypeClient;
