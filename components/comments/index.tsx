'use client'
import React, { useEffect, useState } from "react";
import { deleteData, getData } from "@/apiConfig/interceptors";
import { toast } from "../ui/use-toast";
import { AlertModal } from "../modal/alert-modal";
import { Trash } from "lucide-react";
import { Button } from "../ui/button";

const CommentClient = ({ routeId }: any) => {
  const [comments, setComments] = useState<any>({})
  async function fetchData() {
    try {
      const result = await getData(`/admin/comments/${routeId}`);
      if (result.data.status === 200) {
        setComments(result?.data?.data?.comments);
      } else if (result?.data?.status === 400) {
        setComments({});
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const onConfirm = async () => {
    setLoading(true);
    try {
      const result = await deleteData(`/admin/comments/${comments.id}`);
      if (result?.data?.status === 200) {
        setComments({});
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
      <AlertModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={onConfirm}
        loading={loading}
      />
      <div className="rounded-lg overflow-hidden bg-muted dark-shadow mb-[10px] max-[767px]:w-full max-[767px]:order-1 max-[767px]:mt-[20px]">
        <h1 className="text-center font-bold text-2xl pt-4">Comments</h1>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 px-6 py-4">
          <div className="text-sm text-primary">Name:</div>
          <div className="text-sm text-primary font-semibold">
            {comments?.name || "-"}
          </div>

        </div>
        {Object.hasOwn(comments, "id") && <div className="w-full flex justify-end">
          <Button variant="default" onClick={() => setOpen(true)} className="mr-5" >
            <Trash className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>}
        <div className="px-6 pt-4 pb-2 border-t border-gray-200">
          <div className="flex justify-between text-sm text-primary">
            <span>
              Created: {comments && comments.createdAt ? new Date(comments.createdAt).toLocaleDateString() : "Date not available"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default CommentClient;
