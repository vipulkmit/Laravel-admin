"use client";
import React, { useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "./button";
import { ScrollArea, ScrollBar } from "./scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton"

interface DataTableProps<UserData, TValue> {
  columns: ColumnDef<UserData, TValue>[];
  data: any[];
  searchKey: string;
  handleLimitChange: (arg1: any) => void;
  totalPages: any;
  page: any;
  handleNextPage: () => void;
  handlePrevPage: () => void;
  setPage: any;
  hidePagination?: any;
  loading?: any;
  dataLength?: any;
  noResultsMessage?: string;
}

export function DataTable<UserData, TValue>({
  columns,
  data,
  searchKey,
  handleLimitChange,
  totalPages,
  page,
  handlePrevPage,
  handleNextPage,
  setPage,
  hidePagination,
  loading,
  dataLength,
  noResultsMessage = "No results.",
}: DataTableProps<UserData, TValue>) {
  const [selected, setSelected] = useState("")
  const filteredData = useMemo(() => {
    let mappedData = data?.map((item) => {
      if (item?.isOpenRoute) {
        return {
          ...item,
          name: "Free Route",
          distance: 0,
          totalAscent: 0,
          unplaved: 0,
          singleTrack: 0,
          averageTime: 0,
          heightPoint: 0,
        };
      } else {
        return {
          ...item,
          name: item?.name ?? "N/A",
          distance: item?.distance ? item?.distance : "0",
          totalAscent: item?.totalAscent ? item?.totalAscent : "0",
          unplaved: item?.unplaved ? item?.unplaved : "0",
          singleTrack: item?.singleTrack ? item?.singleTrack : "0",
          averageTime: item?.averageTime ? item?.averageTime : "0",
          heightPoint: item?.heightPoint ? item?.heightPoint : "0",
        };
      }
    })

    if (searchKey === "routes") {
      mappedData = mappedData.sort((a, b) => {
        if (a?.isOpenRoute && !b?.isOpenRoute) {
          return -1;
        } else if (!a?.isOpenRoute && b?.isOpenRoute) {
          return 1;
        } else {
          return 0;
        }
      });
    }
    return mappedData;
  }, [data, searchKey]);

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  /* this can be used to get the selectedrows 
  console.log("value", table.getFilteredSelectedRowModel()); */
  const pageSizeOptions = [10, 50, 100, 500];
  return (
    <>
      <div className="">
        <ScrollArea className="rounded-md border md:h-[calc(100vh_-350px)] overflow-auto">
          <Table className="relative table-auto md:table-fixed">
            <TableHeader className="sticky top-0 z-40">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead
                        key={header.id}
                        className="py-[15px]"
                        colSpan={2}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 8 }).map((_, index) => (
                  <TableRow key={index}>
                    {Array.from({ length: dataLength }).map((_, cellIndex) => (
                      <TableCell key={cellIndex} colSpan={2} className="py-[15px] w-full">
                        <Skeleton className="w-[100px] h-[30px] rounded-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => {
                  return (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => {
                        return (
                          <React.Fragment key={cell.id}>
                            {cell.column.id === "coverImageUrl" ||
                              cell.column.id === "profileImageUrl" ? (
                              <>
                                {cell.column.id === "coverImageUrl" && (
                                  <TableCell
                                    key={cell.id}
                                    className="py-[15px]"
                                    colSpan={2}
                                  >
                                    <Image
                                      src={
                                        cell.row.original?.coverImageUrl?.includes("amazonaws")
                                          ? cell.row.original?.coverImageUrl
                                          : "/placeholder.webp"
                                      }
                                      width={100}
                                      height={25}
                                      alt="cover-image"
                                      onError={(e: any) =>
                                        (e.target.src = "/placeholder.webp")
                                      }
                                      className="h-[35px] w-[70px]"
                                    />
                                  </TableCell>
                                )}
                              </>
                            ) : (
                              <TableCell
                                colSpan={2}
                                key={cell.id}
                                style={{
                                  width: cell.column.id === "status" ? "200px" : "",
                                }}
                                className="py-[15px] break-words"
                              >
                                {flexRender(
                                  cell.column.columnDef.cell,
                                  cell.getContext()
                                )}
                              </TableCell>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </TableRow>
                  );
                })
              ) : (
                <TableRow key="no-results">
                  <TableCell
                    colSpan={columns.length * 2}
                    className="h-96 text-center"
                  >
                    {noResultsMessage}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
      {/* <div className="flex flex-col gap-2 sm:flex-row items-center justify-end space-x-2 py-4"> */}
      {!hidePagination && (
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between w-full py-1">
            <div className="flex-1 text-sm text-muted-foreground"></div>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6 lg:gap-8">
              <div className="flex items-center space-x-2">
                <p className="whitespace-nowrap text-sm font-medium">
                  Rows per page
                </p>
                <Select
                  value={`${selected ? table.getState().pagination.pageSize : "100"}`}
                  onValueChange={(value) => {
                    table.setPageSize(Number(value));
                    handleLimitChange(value);
                    setSelected(value)
                  }}
                >
                  <SelectTrigger className="h-8 w-[70px]">
                    <SelectValue
                      placeholder={table.getState().pagination.pageSize.toString()}
                    />
                  </SelectTrigger>
                  <SelectContent side="top">
                    {pageSizeOptions.map((pageSize) => (
                      <SelectItem key={pageSize} value={`${pageSize}`}>
                        {pageSize}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2 w-full pb-2">
            <div className="flex w-[100px] items-center justify-center text-sm font-medium">
              Page {page} of {totalPages}
            </div>
            <div className="flex items-center space-x-2">
              <Button
                aria-label="Go to first page"
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => setPage(1)}
                disabled={page === 1}
              >
                <DoubleArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                aria-label="Go to previous page"
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => handlePrevPage()}
                disabled={page === 1}
              >
                <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                aria-label="Go to next page"
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={() => handleNextPage()}
                disabled={page === totalPages}
              >
                <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                aria-label="Go to last page"
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => setPage(totalPages)}
                disabled={page === totalPages}
              >
                <DoubleArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
