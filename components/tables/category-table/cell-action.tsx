"use client";;
import { AlertModal } from "@/components/modal/alert-modal";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CategoryState, useCategoryStore } from "@/lib/store";
import { useToast } from "../../ui/use-toast";
import { deleteData, getData } from "@/apiConfig/interceptors";
import { Edit, Trash } from "lucide-react";

interface CellActionProps {
    data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
    const { getCategory }: any = useCategoryStore((state: CategoryState) => ({
        getCategory: state.getCategory,
      }));
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    async function fetchData() {
        try {
          const result = await getData(`/admin/way-categories/all`);
    
          if (result.data.status === 200) {
            getCategory(result?.data?.data);
          } else if (result?.data?.status === 400) {
            getCategory([]);
          }
        } catch (error) {
          console.log("error >>>", error);
        }
      }
    

    const onConfirm = async () => {
        setLoading(true);
        try {
            const result = await deleteData(`/admin/way-categories/${data.id}`);
            if (result?.status === 200) {
                fetchData()
                toast({
                    variant: "success",
                    title: "Category Deleted",
                    description: "The category deleted successfully",

                });
                setOpen(false);
                router.push('/dashboard/category');
            } else {
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "There was a problem with your request.",
                });
            }
        } catch (error) {
            console.log(error)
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
                        onClick={() => router.push(`/dashboard/category/update?id=${data.id}`)}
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
