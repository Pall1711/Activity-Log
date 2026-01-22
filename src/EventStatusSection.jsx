import React from "react";
import { Clock, CheckCircle, XCircle } from "lucide-react";

export default function EventStatusSection() {
  return (
    <div
      className="
        flex flex-col items-start 
        gap-[20px] 
        p-[16px] 
        rounded-[24px] 
        bg-white 
        w-full
      "
    >
      <div className="grid grid-cols-3 gap-4 w-full">

        {/* EVENTS */}
        <div className="bg-white border border-[#EAECF0] shadow-sm rounded-[20px] px-5 py-4 flex items-center gap-4">
          <Clock size={42} className="text-gray-600" />
          <div>
            <p className="text-gray-600 text-sm">Events</p>
            <h2 className="text-2xl font-bold">3,501</h2>
          </div>
        </div>

        {/* SUCCESS */}
        <div className="bg-white border border-[#EAECF0] shadow-sm rounded-[20px] px-5 py-4 flex items-center gap-4">
          <CheckCircle size={42} className="text-[#5f4ef0]" />
          <div>
            <p className="text-gray-600 text-sm">Success</p>
            <h2 className="text-2xl font-bold">1,024</h2>
          </div>
        </div>

        {/* FAILED */}
        <div className="bg-white border border-[#EAECF0] shadow-sm rounded-[20px] px-5 py-4 flex items-center gap-4">
          <XCircle size={42} className="text-red-500" />
          <div>
            <p className="text-gray-600 text-sm">Failed</p>
            <h2 className="text-2xl font-bold">256</h2>
          </div>
        </div>

      </div>
    </div>
  );
}
