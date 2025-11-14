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
import { Input } from "@/components/ui/input";
import Image from "next/image";

const TypeClient = () => {
  const router = useRouter();
  const { types, getType }: any = useTypeStore((state: TypeState) => ({
    types: state.types,
    getType: state.getType,
  }));
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const totalPages = Math.ceil(totalRecords / limit);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const searchParam = searchValue ? `&search=${encodeURIComponent(searchValue)}` : '';
      const result = await getData(`/admin/way-types/all?limit=${limit}&page=${page}${searchParam}`);
      if (result.data.status === 200) {
        getType(result?.data?.data);
        setTotalRecords(result?.data?.data?.total);
        setLoading(false)
      } else if (result?.data?.status === 400) {
        getType([]);
        setTotalRecords(0);
        setLoading(false)
      }
    } catch (error) {
      console.log("error >>>", error);
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData();
  }, [limit, page, searchValue]);

  useEffect(() => {
    if (limit) {
      setPage(1)
    }
  }, [limit])

  useEffect(() => {
    if (searchValue !== undefined) {
      setPage(1)
    }
  }, [searchValue])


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

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (value.startsWith(' ')) {
      setSearchValue(value.trimStart());
    } else {
      setSearchValue(value);
    }
    setPage(1)
  };

  return (
    <>
      <div className="flex items-start justify-between">
        <Heading
          title={`Types (${totalRecords})`}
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
      <div className="relative w-full lg:w-[30%] mt-4">
        <Input
          placeholder="Search types"
          value={searchValue}
          onChange={handleSearchChange}
          className="w-[100%] pr-8"
          type="text"
        />
        <Image
          src="/assets/search.svg"
          alt="search"
          height={0}
          width={0}
          className="absolute right-2 top-2 w-auto h-[55%]"
          style={{
            filter: "brightness(0) saturate(100%) invert(51%) sepia(8%) saturate(8%) hue-rotate(326deg) brightness(97%) contrast(88%)"
          }}
        />
      </div>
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
