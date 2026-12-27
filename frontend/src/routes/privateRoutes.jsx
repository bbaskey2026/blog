import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks";
import { CreateBlogPage, DashboardPage } from "../pages";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

/**
 * Authenticated route definitions requiring a logged-in user.
 */
export const privateRoutes = [
  {
    path: "/create-blog",
    element: (
      <PrivateRoute>
        <CreateBlogPage />
      </PrivateRoute>
    ),
  },
  {
    path: "/edit-blogs",
    element: (
      <PrivateRoute>
        <CreateBlogPage />
      </PrivateRoute>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardPage />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "my-blogs", element: <DashboardPage /> },
      { path: "edit-blog", element: <CreateBlogPage /> },
    ],
  },
];
