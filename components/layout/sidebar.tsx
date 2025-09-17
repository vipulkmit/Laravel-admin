'use client'
import { useState } from 'react';
import { DashboardNav } from "@/components/dashboard-nav";
import { navItems } from "@/constants/data";
import { ChevronLeft, MenuIcon } from 'lucide-react';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <nav
      className={`h-screen border-r pt-16 lg:block duration-500 ease-out ${isCollapsed ? 'w-0 lg:w-16' : 'w-[300px]'}`}
    >
      <>
      {isCollapsed ? <MenuIcon
        className={` cursor-pointer h-5 ml-5 my-2 rounded-full hidden lg:flex items-center justify-center `}
        onClick={toggleCollapse}
      > </MenuIcon> : <ChevronLeft className='ml-auto cursor-pointer my-2 h-5 mr-2' onClick={toggleCollapse} />}
        {/* {isCollapsed ? '>' : '<'} */}
      
      </>
      <div className="space-y-4 h-full">
        <div className={`px-3 py-2 hidden lg:block `}>
          <div className="space-y-1">
            <DashboardNav items={navItems} setOpen={setIsCollapsed} isCollapsed={isCollapsed} />
          </div>
        </div>
      </div>
    </nav>
  );
}
