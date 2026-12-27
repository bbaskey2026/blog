import React from "react";
import { BlogDetailPage, HomePage, TopicSelectionPage } from "../pages";

/**
 * Publicly accessible route definitions.
 */
export const publicRoutes = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/select-interested-topics",
    element: <TopicSelectionPage />,
  },
  {
    path: "/blog/:slug",
    element: <BlogDetailPage />,
  },
];
