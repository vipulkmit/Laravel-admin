"use client"
import ThemeToggle from "@/components/layout/ThemeToggle/theme-toggle";
import Link from "next/link";
import Image from "next/image";
import { LogOutIcon } from "lucide-react";
import { Button } from "../ui/button";

export default function HeaderManager() {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/routemanager";
  };

  return (
    <div className="fixed top-0 left-0 right-0 supports-backdrop-blur:bg-background/60 border-b bg-background/95 backdrop-blur z-20">
      <nav className="h-14 flex items-center justify-between px-4">
        <div className="block">
          <Link
            href={"/routemanager/dashboard"}
          >
            <Image src="/assets/logo.svg" alt="svg" priority width={100} height={55}
              className="h-[50px] w-[170px] lg:h-[50px] lg:w-[220px] logo-img"
            />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="outline" size="icon"
            onClick={handleLogout}
          >
            <LogOutIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 " />
          </Button>
        </div>
      </nav>
    </div>
  );
}
