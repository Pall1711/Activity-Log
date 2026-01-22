import React from "react";
import { Home, Grid, Server, Bell, LogOut } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="
      inline-flex 
      h-[689px] 
      p-3 
      flex-col 
      items-center 
      gap-6 
      rounded-[24px] 
      bg-white 
      shadow-sm 
      border border-[#EAECF0]
      ml-6   
      mt-4   
    ">
      <Home size={26} className="text-gray-600 hover:text-black cursor-pointer" />
      <Grid size={26} className="text-gray-600 hover:text-black cursor-pointer" />
      <Server size={26} className="text-gray-600 hover:text-black cursor-pointer" />
      <Bell size={26} className="text-gray-600 hover:text-black cursor-pointer" />

      <div className="mt-auto pt-4">
        <LogOut size={26} className="text-gray-600 hover:text-black cursor-pointer" />
      </div>
    </div>
  );
}
