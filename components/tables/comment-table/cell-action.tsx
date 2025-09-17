"use client";
import { AlertModal } from "@/components/modal/alert-modal";
import {
  DropdownMenu,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CommentState, useCommentStore, useWayPointStore, WayPointState } from "@/lib/store";
import { useToast } from "../../ui/use-toast";
import { deleteData, getData } from "@/apiConfig/interceptors";
import { Edit, Trash } from "lucide-react";

interface CellActionProps {
  data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const { getWaypoints }: any = useWayPointStore((state: WayPointState) => ({
    getWaypoints: state.getWaypoints,
  }));
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const { pathname } = window.location;
    const segments = pathname.split('/');
    const lastSegment = segments.pop();
    setId(lastSegment || null);
  }, []);

  async function fetchWayPoint() {
    if (id === null) return; 

    try {
      const result = await getData(`/admin/way-points/single/${id}`);
      if (result.data.status === 200) {
        console.log({result})
        getWaypoints(result?.data?.data?.wayPoint);
      } else if (result?.data?.status === 400) {
        getWaypoints([]);
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const onConfirm = async () => {
    setLoading(true);
    try {
      const result = await deleteData(`/admin/comments/${data.id}`);

      if (result?.status === 200) {
        fetchWayPoint ();
        toast({
          variant: "success",
          title: "Comment Deleted",
          description: "The comment deleted successfully",
        });
        setOpen(false);
        router.push(`/dashboard/route/view/waypoint/${id}`);
      } else {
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
            onClick={() =>
              router.push(`/dashboard/comments/update?id=${data.id}`)
            }
          >
            <Edit className="mr-[1rem] h-4 w-4" />
          </button>
          <button onClick={() => setOpen(true)}>
            <Trash className="mr-2 h-4 w-4" />
          </button>
        </DropdownMenu>
      </div>
    </>
  );
};
