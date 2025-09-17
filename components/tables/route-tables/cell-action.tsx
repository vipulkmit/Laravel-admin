"use client";;
import { AlertModal } from "@/components/modal/alert-modal";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Edit, EyeIcon, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RouteState, useRouteStore } from "@/lib/store";
import { useToast } from "../../ui/use-toast";
import { deleteData, getData } from "@/apiConfig/interceptors";

interface CellActionProps {
  data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { getRoutes, limit, page } = useRouteStore((state: RouteState) => ({
    limit: state.limit,
    page: state.page,
    getRoutes: state.getRoutes,
  }));
  const { toast } = useToast();

  async function fetchData() {
    try {
      const result = await getData(`/admin/tracking-route/all?limit=${limit}&page=${page}`);
      if (result.data.status === 200) {
        getRoutes(result?.data?.data)
      } else if (result?.data?.status === 400) {
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  const onConfirm = async () => {
    setLoading(true);
    try {
      const result = await deleteData(`/admin/tracking-route/${data.id}`);
      if (result?.data?.status === 200) {
        toast({
          variant: "success",
          title: "Route Deleted",
          description: "The route deleted successfully",
        });
        setOpen(false)
        fetchData()
        router.push('/dashboard/route')
      } else {
        toast({
          variant: "destructive",
          title: "Please select gpx file",
          description: "There was a problem with your request.",
        });
      }
    } catch (error) {
      console.log("error", error);
      toast({
        variant: "destructive",
        title: "Please select gpx file",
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
        <DropdownMenu modal={false} >
          <button
            onClick={() => router.push(`/dashboard/route/view/${data.id}`)}
          >
            <EyeIcon className="mr-4 h-5 w-5" />
          </button>
          <button
            onClick={() => router.push(`/dashboard/route/${data.id}`)}
            disabled={data?.isOpenRoute}
            className={`${data?.isOpenRoute ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Edit className="mr-4 h-4 w-4 " />
          </button>
          <button
            onClick={() => setOpen(true)}
            disabled={data?.isOpenRoute}
            className={`${data?.isOpenRoute ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Trash className="h-4 w-4 " />
          </button>


        </DropdownMenu>
      </div>
    </>
  );
};
