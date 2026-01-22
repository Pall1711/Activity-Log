import React from "react";

export default function Navbar() {
  return (
    <div
      className="
        flex 
        w-[1186px]
        px-[14px] 
        py-[8px] 
        justify-between 
        items-center 
        rounded-[24px] 
        bg-white 
        shadow-sm 
        border border-[#EAECF0]
        ml-6
        mt-4
      "
    >
      <h1 className="text-[20px] font-semibold text-gray-800">
        Logs <span className="text-gray-500">/ Activity Log</span>
      </h1>

      <div></div>
    </div>
  );
}
