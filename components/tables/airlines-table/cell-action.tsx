"use client";;
import { AlertModal } from "@/components/modal/alert-modal";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AirlinesState, useAirlineStore } from "@/lib/store";
import { useToast } from "../../ui/use-toast";
import { deleteData, getData } from "@/apiConfig/interceptors";
import { Edit, Trash } from "lucide-react";

interface CellActionProps {
    data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
    const { getAirline }: any = useAirlineStore((state: AirlinesState) => ({
        getAirline: state.getAirline,
    }));
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    async function fetchData() {
        try {
            const result = await getData(`/admin/airlines/all`);

            if (result.data.status === 200) {
                getAirline(result?.data);
            } else if (result?.data?.status === 400) {
                getAirline([]);
            }
        } catch (error) {
            console.log("error >>>", error);
        }
    }

    const onConfirm = async () => {
        setLoading(true);
        try {
            const result = await deleteData(`/admin/airlines/${data.id}`);
            if (result?.status === 200) {
                fetchData()
                toast({
                    variant: "success",
                    title: "Airline Deleted",
                    description: "The airline deleted successfully",

                });
                setOpen(false);
                router.push('/dashboard/airlines');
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
                        onClick={() => router.push(`/dashboard/airlines/update?id=${data.id}&name=${data.name}`)}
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
