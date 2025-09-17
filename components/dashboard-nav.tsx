"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { NavItem } from "@/types";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { LogOutIcon } from "lucide-react";

interface DashboardNavProps {
  items: NavItem[];
  setOpen?: Dispatch<SetStateAction<boolean>>;
  isCollapsed?: boolean;
}

export function DashboardNav({ items, setOpen, isCollapsed }: DashboardNavProps) {
  const path = usePathname();
  const router = useRouter();
  const [isDashboardExpanded, setIsDashboardExpanded] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isCollapsed) {
      timeout = setTimeout(() => {
        setIsDashboardExpanded(true);
      }, 500);
    } else {
      setIsDashboardExpanded(false);
    }

    return () => clearTimeout(timeout);
  }, [isCollapsed]);

  if (!items?.length) {
    return null;
  }

  return (
    <nav className="flex flex-col">
      <div className="flex-1">
        {items.map((item, index) => {
          const Icon = Icons[item.icon || "arrowRight"];
          return item.href ? (
            <Link
              key={index}
              href={item.disabled ? "/" : item.href}
              onClick={() => {
                // if (setOpen) setOpen(false);
              }}
              onMouseEnter={() => setHoveredIndex(index)} // Set hovered index
              onMouseLeave={() => setHoveredIndex(null)}  // Reset hovered index
              className={cn(
                "group mb-1 flex items-center h-9 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground w-full",
                path === item.href ? "bg-accent" : "transparent",
                item.disabled && "cursor-not-allowed opacity-80"
              )}
            >
              <span className="flex items-center">
                <Icon className="mr-2 h-4 w-4" />
                <span
                  className={`
                    transition-opacity duration-600 ease-in-out overflow-hidden whitespace-nowrap
                    ${!isCollapsed || hoveredIndex === index ? "opacity-100 visible max-w-full delay-[100ms]" : "opacity-0 invisible max-w-0"

                    }  ${!isCollapsed ? "" : `ml-3 z-50 sidebar p-2 rounded-lg`}`}
                >
                  {item.title}
                </span>
              </span>
            </Link>
          ) : null;
        })}
      </div>

      {isDashboardExpanded && !isCollapsed ? <button
        onClick={() => {
          localStorage.clear();
          router.push("/");
        }}
        className="block"
      >
        <span
          className={cn(
            "group border border-gray-300 rounded-lg flex items-center justify-between px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground absolute w-[92%] bottom-5 md:w-[94%] lg:w-auto",
          )}
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src={""} alt={""} />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <span className="flex flex-col gap-1 items-center">
            <span>Admin</span>
            <span className="text-[12px] mx-3">admin@admin.com</span>
          </span>
          <span className="flex gap-2 items-center">
            <LogOutIcon className="mr-2 h-4 w-4" />
          </span>
        </span>
      </button> :
        <>

          {isCollapsed && <button className="absolute bottom-9 left-4 cursor-pointer"
            // onClick={() => setOpenModal(true)}
            onClick={() => {
              localStorage.clear();
              router.push("/");
            }}
          >
            {/* <AlertModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onConfirm={onConfirm}
        loading={loading}
        /> */}
            <Avatar className="h-8 w-8">
              <AvatarImage src={""} alt={""} />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
          </button>}
        </>
      }
    </nav>
  );
}
