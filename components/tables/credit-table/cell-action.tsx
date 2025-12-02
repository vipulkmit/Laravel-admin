"use client";
import { AlertModal } from "@/components/modal/alert-modal";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "../../ui/use-toast";
import { deleteData } from "@/apiConfig/interceptors";
import { Edit, Trash } from "lucide-react";

interface CellActionProps {
  data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const onConfirm = async () => {
    setLoading(true);
    try {
      const result = await deleteData(`/admin/credits/${data.id}`);
      if (result?.status === 200 || result?.data?.status === 200) {
        toast({
          variant: "success",
          title: "Credit Deleted",
          description: "The credit deleted successfully",
        });
        setOpen(false);
        // Refresh the page to update the list
        window.location.reload();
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
          title="Are you sure you want to delete this credit?"
          description={data?.title ? `This will delete the credit for "${data?.title}".` : ""}
        />
        <DropdownMenu modal={false}>
          <button
            onClick={() => router.push(`/dashboard/credits/update?id=${data.id}`)}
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

