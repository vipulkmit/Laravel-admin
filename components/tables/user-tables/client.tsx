"use client";
import { DataTable } from "@/components/ui/data-table";
import { Heading } from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";
import { User } from "@/constants/data";
import { columns } from "./columns";
import { useUserStore, AppState } from "@/lib/store";
import { useEffect, useState } from "react";
import { getData } from "@/apiConfig/interceptors";
import { Input } from "../../ui/input";
import Image from "next/image";

interface ProductsClientProps {
  data: User[];
}

export const UserClient: React.FC<ProductsClientProps> = ({ data }) => {
  const { users, getUsers }: any = useUserStore((state: AppState) => ({
    users: state.users,
    getUsers: state.getUsers,
  }));

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const totalPages = Math.ceil(totalRecords / limit);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (limit) {
      setPage(1)
    }
  }, [limit])


  useEffect(() => {
    if (searchValue?.includes(String?.fromCharCode(92))) {
      getUsers([]);
    } else {
      const fetchData = async () => {
        try {
          const result = await getData(`/admin/allUser?limit=${limit}&page=${page}&search=${encodeURIComponent(searchValue)}`);
          if (result?.data?.status === 200) {
            getUsers(result?.data?.data?.users);
            setTotalRecords(result?.data?.data?.total);
            setLoading(false)
          } else if (result?.data?.status === 400) {
            getUsers([]);
            setTotalRecords(0);
          }
        } catch (error) {
          console.log("Error:", error);
        }
      };
    
      fetchData();
    }    

  }, [limit, page, searchValue]);

  const handleLimitChange = (limit: any) => setLimit(limit);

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

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // setSearchValue(event.target.value);  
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
        <Heading title={`Users (${totalRecords})`} description="Manage users" />
      </div>
      <Separator />
      <div className="relative w-full lg:w-[30%] ">
        <Input
          placeholder={`Search email`}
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
        searchKey="email"
        columns={columns}
        data={users}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        setPage={setPage}
        loading={loading}
        dataLength={7}
      />
    </>
  );
};
