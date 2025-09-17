'use client';;
import { useEffect, useState } from "react";
import { Heading } from "../ui/heading";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { FeedbackState, useFeedbackStore } from "@/lib/store";
import { columns } from "../tables/feedback-table/columns";

const FeedbackClient = () => {
  const { feedbacks, getFeedback }: any = useFeedbackStore((state: FeedbackState) => ({
    feedbacks: state.feedbacks,
    getFeedback: state.getFeedback,
  }));
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalRecords, setTotalRecords] = useState(0);
  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getData(`/admin/feedback/all?limit=${limit}&page=${page}`);
      if (result.data.status === 200) {
        getFeedback(result?.data?.data);
        setTotalRecords(result?.data?.data?.total);
      } else if (result?.data?.status === 400) {
        getFeedback([]);
        setTotalRecords(0);
      }
    } catch (error) {
      console.log("error >>>", error);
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
          title={`Feedbacks (${feedbacks?.total ? feedbacks?.total : 0})`}
          description="Manage feedbacks"
        />
      </div>
      <Separator />
      {feedbacks && feedbacks?.feedbacks && <DataTable 
        searchKey="name" 
        columns={columns} 
        data={feedbacks?.feedbacks}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
      />}
    </>
  );
};

export default FeedbackClient;
