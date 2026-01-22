import React from "react";
import { Search, Filter, RefreshCw, MoreVertical } from "lucide-react";

export default function ActivityLog() {
  const logs = [
    {
      date: "28/02/24 12:41 AM",
      sub: "Sign-In",
      event: "Successfully signed in into the system",
      uid: "832716497",
      type: "User initiated",
      ip: "192.168.1.1",
      status: "Success",
    },
  ];

  const getStatusDot = (status) =>
    status === "Success" ? "bg-green-500" : "bg-red-500";

  return (
    <div className="px-8 pb-12 pt-6">
      {/* CARD */}
      <div className="bg-white w-full rounded-2xl shadow-sm border border-gray-200 p-4">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Activity Logs</h2>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="flex items-center bg-[#F5F6FA] rounded-lg px-3 py-2 w-[260px] border border-gray-200">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="ml-2 w-full outline-none text-sm bg-transparent"
              />
            </div>

            {/* Filter */}
            <button className="bg-[#F5F6FA] border border-gray-200 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
              <Filter size={16} className="text-gray-600" />
              Filter
            </button>

            {/* Refresh */}
            <button className="bg-[#F5F6FA] border border-gray-200 px-4 py-2 rounded-lg flex items-center gap-2 text-sm">
              <RefreshCw size={16} className="text-gray-600" />
              Refresh
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full text-sm">
            <thead className="bg-gray-100 text-gray-600 border-b">
              <tr>
                {[
                  "DATE",
                  "SUB-CATEGORY",
                  "EVENT",
                  "UID",
                  "EVENT TYPE",
                  "IP ADDRESS",
                  "STATUS",
                  "ACTION",
                ].map((col, i) => (
                  <th key={i} className="p-3 text-left font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {Array(10)
                .fill(logs[0])
                .map((row, i) => (
                  <tr
                    key={i}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-3">{row.date}</td>
                    <td className="p-3">{row.sub}</td>
                    <td className="p-3">{row.event}</td>
                    <td className="p-3 text-[#5b4ef0] font-semibold">
                      {row.uid}
                    </td>
                    <td className="p-3">{row.type}</td>
                    <td className="p-3">{row.ip}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full ${getStatusDot(
                            row.status
                          )}`}
                        />
                        {row.status}
                      </div>
                    </td>
                    <td className="p-3">
                      <MoreVertical className="text-gray-500 cursor-pointer hover:text-black" />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-4 px-4 py-3">
          <p className="text-sm text-gray-700">Show</p>

          <div className="flex gap-2">
            {["<", "1", "2", "3", "4", "5", ">"].map((p, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded-full ${
                  p === "2"
                    ? "bg-[#5b4ef0] text-white"
                    : "bg-white border border-gray-200"
                }`}
                style={{
                  boxShadow:
                    p === "2" ? "none" : "0px 1px 3px rgba(0,0,0,0.1)",
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
