import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthorizationSection() {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const tabs = [
    { label: "Authentication", path: "/authentication" },
    { label: "Onboarding", path: "/onboarding" },
    { label: "Collections", path: "/collections" },
    { label: "Payout", path: "/payout" },
    { label: "ConnectedBanking", path: "/connected-banking" },
  ];

  const handleClick = (index, path) => {
    setActiveTab(index);
    navigate(path);
  };

  return (
    <div className="
      flex items-center gap-3 
      bg-[#231F45] 
      w-[1186px] h-[60px] 
      rounded-b-[24px] 
      px-4 ml-6  
    ">
      {tabs.map((tab, i) => (
        <button
          key={i}
          onClick={() => handleClick(i, tab.path)}
          className={`
            px-4 py-[6px] text-sm 
            ${activeTab === i 
              ? "bg-white text-[#231F45] font-medium rounded-full shadow-sm"
              : "bg-[#2E2A57] text-white opacity-80 rounded-full"
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
