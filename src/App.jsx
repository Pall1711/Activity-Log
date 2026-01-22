import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AuthorizationSection from "./AuthorizationSection";
import EventStatusSection from "./EventStatusSection";
import ActivityLog from "./ActivityLog";
import Onboarding from "./Onboarding";
import { Routes, Route } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => setLoading(false), 2000); // 2 seconds delay
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        {/* Skeleton Loader Example */}
        {loading ? (
          <div className="p-4 space-y-4">
            <Skeleton height={50} />
            <Skeleton height={50} />
          </div>
        ) : (
          <>
            <AuthorizationSection />
            <EventStatusSection />
          </>
        )}

        <div className="flex-1 p-4">
          <Routes>
            <Route path="/authentication" element={<ActivityLog />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/collections" element={<div>Collections Page</div>} />
            <Route path="/payout" element={<div>Payout Page</div>} />
            <Route path="/connected-banking" element={<div>Connected Banking Page</div>} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
