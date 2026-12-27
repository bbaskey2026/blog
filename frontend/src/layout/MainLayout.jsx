import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import GlobalLoader from "../components/GlobalLoader";

/**
 * Primary application shell using MUI Box layout with persistent Header, Footer, and GlobalLoader.
 */
export function MainLayout({ children }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <GlobalLoader />
      <Header />
      <Box component="main" sx={{ flex: 1 }}>
        {children || <Outlet />}
      </Box>
      <Footer />
    </Box>
  );
}
