import React from "react";
import { useGlobalLoading } from "../context/LoadingContext";
import "./GlobalLoader.css";

const GlobalLoader = () => {
  const { isLoading } = useGlobalLoading();

  if (!isLoading) return null;

  return (
    <>
      <div className="global-top-progress" role="progressbar" aria-label="Loading">
        <div className="global-top-progress-bar" />
      </div>
      <div className="global-loader-pill" aria-live="polite">
        <span className="global-loader-spinner" />
        <span>Loading...</span>
      </div>
    </>
  );
};

export default GlobalLoader;
