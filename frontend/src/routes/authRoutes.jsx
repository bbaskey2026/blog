import React from "react";
import { LoginPage, RegisterPage } from "../pages";

/**
 * Separate authentication route definitions (/login, /register).
 */
export const authRoutes = [
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
];
