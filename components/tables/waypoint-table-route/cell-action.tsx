"use client";
import {
  DropdownMenu,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "../../ui/use-toast";
import { deleteRouteManagerData, getRouteManagerData } from "@/apiConfig/interceptors";
import { EyeIcon, Trash } from "lucide-react";
import { useWayPointStore, WayPointState } from "@/lib/store";
import { AlertModal } from "@/components/modal/alert-modal";

interface CellActionProps {
  data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const { waypoints, getWaypoints }: any = useWayPointStore((state: WayPointState) => ({
    waypoints: state.waypoints,
    getWaypoints: state.getWaypoints,
  }));
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  async function fetchData() {
    try {
      const result = await getRouteManagerData(`/route-manager/way-points/${waypoints?.WayPoint[0]?.routeId}`);
      if (result?.status === 200) {
        getWaypoints(result?.data);
      } else if (result?.data?.status === 400) {
        getWaypoints([]);
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  const onConfirm = async () => {
    setLoading(true);
    try {
      const result = await deleteRouteManagerData(`/route-manager/way-point/${data?.id}`);
      if (result?.data?.status === 200) {
        getWaypoints(result?.data?.wayPoint);
        fetchData()
        toast({
          variant: "success",
          title: "Way-point Deleted",
          description: "The way-point deleted successfully",
        });
        setOpen(false);
      } else if (result?.data?.status === 404) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "The way-point not found",
        });
      }
      else {
        fetchData()
        toast({
          variant: "destructive",
          title: "Error",
          description: "There was a problem with your request.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "There was a problem with your request.",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="flex justify-start">
        <AlertModal
          isOpen={open}
          onClose={() => setOpen(false)}
          onConfirm={onConfirm}
          loading={loading}
        />
        <DropdownMenu modal={false}>
          <button
            onClick={() => router.push(`/routemanager/route/view/waypoint/${data.id}`)}
          >
            <EyeIcon className="mr-4 h-5 w-5" />
          </button>

          <button onClick={() => setOpen(true)}>
            <Trash className="mr-2 h-4 w-4" />
          </button>
        </DropdownMenu>
      </div>
    </>
  );
};
