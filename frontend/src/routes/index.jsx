import React from "react";
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { AuthLayout, MainLayout } from "../layout";
import { authRoutes } from "./authRoutes";
import { publicRoutes } from "./publicRoutes";
import { privateRoutes } from "./privateRoutes";

/**
 * Root wrapper providing AuthContext inside the React Router tree.
 */
const RootAuthWrapper = () => (
  <AuthProvider>
    <Outlet />
  </AuthProvider>
);

export const router = createBrowserRouter([
  {
    element: <RootAuthWrapper />,
    children: [
      {
        element: <AuthLayout />,
        children: authRoutes,
      },
      {
        element: <MainLayout />,
        children: [
          ...publicRoutes,
          ...privateRoutes,
          { path: "*", element: <Navigate to="/" replace /> },
        ],
      },
    ],
  },
]);
