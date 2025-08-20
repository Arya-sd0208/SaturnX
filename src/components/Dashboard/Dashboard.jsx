import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

import Sidebar from "../Dashboard/Sidebar";
import Header from "../Dashboard/Header";
import DashboardHome from "../Dashboard/DashboardHome";
import EmployeeList from "../Employee/EmployeeList";
import AttendanceView from "../Attendance/AttendanceView";
import MessageCenter from "../Messages/MessageCenter";
import FeedView from "../Feed/FeedView";
import LeavesPage from "../Leaves/LeavesPage";




const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { darkMode } = useSelector((state) => state.theme);
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  // Redirect to login if no user/token
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // If no user, do not render dashboard (optional: can show loading or null)
  if (!user) {
    return null;
  }

  return (
    <div
      className={`App flex h-screen w-full overflow-hidden ${darkMode
        ? "bg-gradient-to-br from-gray-900 via-slate-900 to-indigo-950"
        : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
        }`}
    >
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <motion.main
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex-1 overflow-x-hidden overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8"
        >
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/attendance" element={<AttendanceView />} />
            <Route path="/messages" element={<MessageCenter />} />
            {/* <Route path="/Leave" element={<LeavesPage />} />
            <Route path="/feed" element={<FeedView />} /> */}

            <Route path="/leaves" element={<LeavesPage />} />

            <Route path="/feed" element={<FeedView />} />
          </Routes>

        </motion.main>
      </div>
    </div>
  );
};

export default Dashboard;
