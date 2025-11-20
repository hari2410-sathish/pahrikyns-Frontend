// src/pages/admin/AdminLayout.jsx
import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar"; // 🔥 admin folder
import Topbar from "./Topbar";

// Contexts
import { useLoading } from "../../contexts/LoadingContext";

// 🔥 correct location
import LoadingSpinner from "../../components/common/LoadingSpinner";

export default function AdminLayout() {
  const { visible } = useLoading();

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Right side */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Topbar />
        
        <Box sx={{ p: { xs: 2, md: 3 }, width: "100%" }}>
          <Outlet />
        </Box>
      </Box>

      <LoadingSpinner open={visible} />
    </Box>
  );
}
