'use client'
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { CategoryState, useCategoryStore } from "@/lib/store";
import { columns } from "../tables/category-table/columns";

const CategoryClient = () => {
  const router = useRouter();
  const { categories, getCategory }: any = useCategoryStore((state: CategoryState) => ({
    categories: state.categories,
    getCategory: state.getCategory,
  }));

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);
  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getData(`/admin/way-categories/all?limit=${limit}&page=${page}`);
      if (result.data.status === 200) {
        getCategory(result?.data?.data);
        setTotalRecords(result?.data?.data?.total);
        setLoading(false)
      } else if (result?.data?.status === 400) {
        getCategory([]);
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
          title={`Categories (${categories?.total ?  categories?.total : 0})`}
          description="Manage categories"
        />
        <Button
          className="text-xs md:text-sm bg-bgPrimary hover:bg-bgPrimary text-white"
          onClick={() => router.push(`/dashboard/category/create`)}
        >
          <Plus className="mr-2 h-4 w-4" /> Add New
        </Button>
      </div>
      <Separator />
        <DataTable
        searchKey="name"
        columns={columns}
        data={categories?.wayCategories || []}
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

export default CategoryClient;
