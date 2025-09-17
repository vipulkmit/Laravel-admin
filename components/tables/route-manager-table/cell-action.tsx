"use client";

import { useState } from "react";
import { useToast } from "../../ui/use-toast";
import { deleteData, getData, patchData } from "@/apiConfig/interceptors";
import { Switch } from "@/components/ui/switch";
import { Edit, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { AlertModal } from "@/components/modal/alert-modal";
import { RouteManagerState, useRouteManagerStore } from "@/lib/store";

interface CellActionProps {
  data: {
    id: string | number;
    isBlocked: boolean;
  };
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [checkedStatus, setCheckedStatus] = useState(data.isBlocked ? "INACTIVE" : "ACTIVE");
  const router = useRouter();
  const { getRouteManage }: any = useRouteManagerStore((state: RouteManagerState) => ({
    getRouteManage: state.getRouteManage,
  }));

  const onCheckedChange = async (checked: boolean) => {
    setCheckedStatus(checked ? "ACTIVE" : "INACTIVE");

    if (!data.id) {
      toast({
        variant: "destructive",
        title: "Missing Data",
        description: "The route data is missing an ID.",
      });
      return;
    }

    setLoading(true);

    const updatedIsBlocked = checked ? false : true;

    try {
      const result = await patchData(`/admin/routeManager/${data.id}`, {
        isBlocked: updatedIsBlocked,
      });

      if (result?.data?.status === 200) {
        toast({
          variant: "success",
          title: "Route Manager Updated",
          description: `Route Manager ${updatedIsBlocked ? "blocked" : "unblocked"} successfully.`,
        });
      } else {
        setCheckedStatus(data.isBlocked ? "INACTIVE" : "ACTIVE");
        toast({
          variant: "destructive",
          title: "Route Manager Update Failed",
          description: "There was a problem with your request.",
        });
      }
    } catch (error) {
      console.error("Error updating route manager:", error);
      setCheckedStatus(data.isBlocked ? "INACTIVE" : "ACTIVE");
      toast({
        variant: "destructive",
        title: "Route Manager Update Failed",
        description: "There was a problem with your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  async function fetchData() {
    try {
      const result = await getData(`/admin/routeManager/all`);
      if (result?.data?.status === 200) {
        getRouteManage(result?.data?.data);
        setLoading(false);
      } else if (result?.data?.status === 400) {
        getRouteManage([]);
        setLoading(false);
      }
    } catch (error) {
      console.log('Error fetching data:', error);
      setLoading(false);
    }
  }

  const onConfirm = async () => {
    setLoading(true);
    try {
      const result = await deleteData(`/admin/route-manager/${data.id}`);
      if (result?.data?.status === 200) {
        toast({
          variant: "success",
          title: "Route Manager Deleted",
          description: "The Route Manager deleted successfully",
        });
        fetchData()
        setOpen(false)
        router.push('/dashboard/routemanager')
      } else {
        toast({
          variant: "destructive",
          title: "Route Manager Deleted Failed",
          description: "There was a problem with your request.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Route Manager Deleted Failed",
        description: "There was a problem with your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-between w-[35%]">
      <AlertModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={onConfirm}
        loading={loading}
      />
      <button onClick={() => setCheckedStatus(checkedStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE")} disabled={loading}>
        <Switch
          checked={checkedStatus === "ACTIVE"}
          onCheckedChange={onCheckedChange}
        />
      </button>

      <button
        onClick={() =>
          router.push(`/dashboard/routemanager/update?id=${data.id}`)
        }
      >
        <Edit className="ml-1 !h-[18px] !w-[18px] mb-1" />
      </button>

      <button onClick={() => setOpen(true)}>
        <Trash className="mr-2 !h-[18px] !w-[18px] mb-1" />
      </button>
    </div>
  );
};
