'use client'

import { useEffect, useState } from "react";
import { Heading } from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "@/components/ui/data-table";
import { getData } from "@/apiConfig/interceptors";
import { ReportState, useReportStore } from "@/lib/store";
import { columns } from "@/components/tables/report-table/columns";

const ReportClient = () => {
  const { reports, getReports }: any = useReportStore((state: ReportState) => ({
    reports: state.reports,
    getReports: state.getReports,
  }));

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const totalPages = Math.ceil(totalRecords / limit);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const result = await getData(`/admin/reports`);
      if (result.data.status === 200) {
        getReports(result?.data?.data);
        setTotalRecords(result?.data?.data?.total || 0);
        setLoading(false);
      } else {
        getReports([]);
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

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };

  const handleLimitChange = (newLimit: number) => setLimit(newLimit);

  return (
    <>
      <div className="flex items-start justify-between">
        <Heading
          title={`Reports (${reports?.total || 0})`}
          description="Manage Reports"
        />
      </div>
      <Separator />
      <DataTable
        searchKey="reportType"
        columns={columns}
        data={reports?.result || []}
        handleLimitChange={handleLimitChange}
        totalPages={totalPages}
        page={page}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        setPage={setPage}
        loading={loading}
        dataLength={4}
        hidePagination={true}
      />
    </>
  );
};

export default ReportClient;
