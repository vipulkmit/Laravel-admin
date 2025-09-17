"use client";
import React, { useEffect, useState } from "react";
import { Heading } from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "../ui/data-table";
import { columns } from "@/components/tables/comment-table/columns";
import { getData } from "@/apiConfig/interceptors";
import { CommentState, useCommentStore } from "@/lib/store";

const CommentsClient = () => {
  const { comments, getComment }: any = useCommentStore(
    (state: CommentState) => ({
      comments: state.comments,
      getComment: state.getComment,
    }),
  );
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchData() {
    try {
      const result = await getData(
        `/admin/comments/all?limit=${limit}&page=${page}`,
      );

      if (result.data.status === 200) {
        getComment(result?.data?.data);
        setTotalRecords(result?.data?.data?.total);
      } else if (result?.data?.status === 400) {
        getComment([]);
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
          title={`Comments (${comments?.total ? comments?.total : 0})`}
          description="Manage Comments"
        />
      </div>
      <Separator />
      <DataTable
        searchKey="name"
        columns={columns}
        data={comments?.comments || []}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages || 1}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
      />
    </>
  );
};

export default CommentsClient;
