"use client";;
import { AlertModal } from "@/components/modal/alert-modal";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppState, useUserStore } from "@/lib/store";
import { useToast } from "../../ui/use-toast";
import { patchData } from "@/apiConfig/interceptors";
import { Switch } from "../../ui/switch";
import Image from "next/image";

interface CellActionProps {
  data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { removeUser } = useUserStore((state: AppState) => ({
    removeUser: state.removeUser,
  }));
  const { toast } = useToast();

  const onConfirm = async () => {
    removeUser(data.id);
    toast({
      variant: "default",
      title: "User Deleted",
      description: "The user deleted successfully",
    });
  };

  return (
    <>
      <AlertModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={onConfirm}
        loading={loading}
      />
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          <DropdownMenuItem
            onClick={() => router.push(`/dashboard/user/${data.id}`)}
          >
            <Edit className="mr-2 h-4 w-4" /> Update
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOpen(true)}>
            <Trash className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

interface StatusDropdownProps {
  status: any;
}

export const StatusDropdown: React.FC<StatusDropdownProps> = ({ status }) => {
  const [checkedStatus, setCheckedStatus] = useState(status?.status);

  useEffect(()=>{
    setCheckedStatus(status?.status)
  },[status?.status])

  const { toast } = useToast();

  const handleChangeStatus = async (data: any) => {
    try {
      const result = await patchData(`/admin/updateUser/${status.id}`, {
        status: data,
      });
      if (result) {
        setCheckedStatus(data);
        toast({
          variant: "success",
          title: data === "ACTIVE" ? "User Activated" : "User Deactivated",
          description:
            data === "ACTIVE"
              ? "The user activated successfully"
              : "The user deactivated successfully",
        });
      }
    } catch (error) {
      console.log("error", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    }
  };

  return (
    <>
      <Switch
        checked={checkedStatus === "ACTIVE" ? true : false}
        onCheckedChange={(data: boolean) =>
          handleChangeStatus(data ? "ACTIVE" : "INACTIVE")
        }
      />
    </>
  );
};

export const EyeIconPageNavigate = ({id}:any) => {
  const router = useRouter()
  return (
    <Image
      onClick={()=>router.push(`/dashboard/user/${id}`)}
      src="/assets/eye.svg"
      alt="eye"
      width={25}
      height={25}
      className="mt-5 md:mt-0 ml-[4px] md:ml-0 w-[27px] "
      style={{
        cursor: "pointer",
        filter:
          "brightness(0) saturate(100%) invert(51%) sepia(8%) saturate(8%) hue-rotate(326deg) brightness(97%) contrast(88%)",
      }}
    />
  );
};
