import { useEffect, useState } from "react";
import { getData } from "@/apiConfig/interceptors";
import { DataTable } from "../ui/data-table";
import { columns } from "../tables/waypoint-table/columns";
import { TypeState, useTypeStore, useWayPointStore, WayPointState } from "@/lib/store";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const WayPointClient = ({ routeId }: any) => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(100);
  const [totalRecords, setTotalRecords] = useState(0);
  const { waypoints, getWaypoints }: any = useWayPointStore((state: WayPointState) => ({
    waypoints: state.waypoints,
    getWaypoints: state.getWaypoints,
  }));
  
  const { types, getType }: any = useTypeStore((state: TypeState) => ({
    types: state.types,
    getType: state.getType,
  }));

  const [typeId, setTypeId] = useState("");

  const totalPages = Math.ceil(totalRecords / limit);

  async function fetchTypes() {
    try {
      const typeResponse = await getData(`/admin/way-types/all?limit=${limit}&page=${page}`);
      if (typeResponse?.data?.status === 200) {
        getType(typeResponse?.data); // Assuming `getType` updates the state correctly
      } else {
        getType({ wayTypes: [] });
      }
    } catch (error) {
      console.error("Error fetching types:", error);
    }
  }

  async function fetchData() {
    try {
      const result = await getData(`/admin/way-points/${routeId}?wayTypeId=${typeId}&limit=${limit}&page=${page}`);
      if (result?.data?.status === 200) {
        console.log({result})
        getWaypoints(result?.data?.data);
        setTotalRecords(result?.data?.data?.total);
      } else {
        getWaypoints([]);
        setTotalRecords(0);
      }
    } catch (error) {
      console.error("Error fetching waypoints:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [limit, page, typeId]); // Include typeId in dependencies

  useEffect(() => {
    if (limit) {
      setPage(1);
    }
  }, [limit]);

  useEffect(() => {
    // Fetch types initially or on component mount
    fetchTypes();
  }, []);

  useEffect(() => {
    // Reset typeId when route changes
    setTypeId(""); // Reset typeId on route change
    fetchTypes(); // Refetch types when route changes
  }, [routeId]);

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage((prev: number) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleLimitChange = (selectedLimit: number) => {
    setLimit(selectedLimit);
  };

  const handleTypeChange = (value: any) => {
    setTypeId(value);
  };


  return (
    <>
      <div className="flex mb-10">
        <Select onValueChange={handleTypeChange}>
          <span className="flex justify-center items-center mr-5">Filter: </span>
          <SelectTrigger className="max-w-[320px]">
            <SelectValue placeholder="Select a Way Type" />
          </SelectTrigger>
          <SelectContent className="select-content">
            <SelectGroup>
              <SelectLabel>Types</SelectLabel>
              <SelectItem value="">All Types</SelectItem>
              {types?.data?.wayTypes?.map((type: any) => (
                <SelectItem key={type.id} value={type.id}>
                  {type.name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      
      <div className="rounded-lg overflow-hidden bg-muted/50 dark-shadow mb-[10px] max-[767px]:w-full max-[767px]:order-1 max-[767px]:mt-[20px] pt-0 p-3 ">
        <h1 className="text-center font-bold text-2xl py-2">Way Points</h1>
        <DataTable
          searchKey="name"
          columns={columns}
          data={waypoints?.WayPoint || []}
          handleLimitChange={handleLimitChange}
          totalPages={totalPages || 1}
          page={page}
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
          setPage={setPage}
        />
      </div>
    </>
  );
};

export default WayPointClient;
