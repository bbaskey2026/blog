import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import GlobalLoader from "../components/GlobalLoader";

/**
 * Dedicated layout for authentication routes (/login, /register).
 */
export function AuthLayout({ children }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <GlobalLoader />
      <Header />
      <Box
        component="main"
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        {children || <Outlet />}
      </Box>
    </Box>
  );
}
