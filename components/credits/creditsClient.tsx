'use client'
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { columns } from "../tables/credit-table/columns";

const CreditsClient = () => {
  const router = useRouter();
  const [credits, setCredits] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const totalPages = Math.ceil(totalRecords / limit);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      setLoading(true);
      const result = await getData(`/admin/credits/all?limit=${limit}&page=${page}`);
      if (result.data.status === 200) {
        // Handle different possible response structures
        const data = result?.data?.data;
        if (Array.isArray(data)) {
          setCredits(data);
          setTotalRecords(data.length);
        } else if (data?.credits) {
          setCredits(data.credits);
          setTotalRecords(data.total || data.credits.length);
        } else {
          setCredits([]);
          setTotalRecords(0);
        }
        setLoading(false);
      } else if (result?.data?.status === 400) {
        setCredits([]);
        setTotalRecords(0);
        setLoading(false);
      }
    } catch (error) {
      console.log("error >>>", error);
      setLoading(false);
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
      setPage((prev: number) => prev - 1);
    }
  };

  const handleLimitChange = (limit: any) => setLimit(limit);

  return (
    <>
      <div className="flex items-start justify-between">
        <Heading
          title={`Credits (${totalRecords})`}
          description="Manage credits"
        />
        <Button
          className="text-xs md:text-sm bg-bgPrimary hover:bg-bgPrimary text-white"
          onClick={() => router.push(`/dashboard/credits/create`)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      <Separator />
      <DataTable
        searchKey="title"
        columns={columns}
        data={credits}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
        loading={loading}
        dataLength={3}
        noResultsMessage="No credits."
      />
    </>
  );
};

export default CreditsClient;

