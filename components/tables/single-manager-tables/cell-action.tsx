"use client";;
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Edit, EyeIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface CellActionProps {
  data: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const router = useRouter();


  return (
    <>
      <div className="flex justify-start">
        <DropdownMenu modal={false} >
          <button
            onClick={() => router.push(`/routemanager/route/view/${data.id}`)}
          >
            <EyeIcon className="mr-4 h-5 w-5" />
          </button>
          <button
            onClick={() => router.push(`/routemanager/route/${data.id}`)}
            disabled={data?.isOpenRoute}
            className={`${data?.isOpenRoute ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Edit className="mr-4 h-4 w-4 " />
          </button>

        </DropdownMenu>
      </div>
    </>
  );
};
