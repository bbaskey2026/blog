import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../utils/api.js";

const LoadingContext = createContext({
  isLoading: false,
  startLoading: () => {},
  stopLoading: () => {},
});

export const LoadingProvider = ({ children }) => {
  const [activeRequests, setActiveRequests] = useState(0);

  const startLoading = useCallback(() => {
    setActiveRequests((count) => count + 1);
  }, []);

  const stopLoading = useCallback(() => {
    setActiveRequests((count) => Math.max(0, count - 1));
  }, []);

  useEffect(() => {
    // Track all global Axios requests
    const reqInterceptor = api.interceptors.request.use(
      (config) => {
        startLoading();
        return config;
      },
      (error) => {
        stopLoading();
        return Promise.reject(error);
      }
    );

    const resInterceptor = api.interceptors.response.use(
      (response) => {
        stopLoading();
        return response;
      },
      (error) => {
        stopLoading();
        return Promise.reject(error);
      }
    );

    // Track all native fetch requests
    const originalFetch = window.fetch.bind(window);
    window.fetch = async (...args) => {
      startLoading();
      try {
        return await originalFetch(...args);
      } finally {
        stopLoading();
      }
    };

    return () => {
      api.interceptors.request.eject(reqInterceptor);
      api.interceptors.response.eject(resInterceptor);
      window.fetch = originalFetch;
    };
  }, [startLoading, stopLoading]);

  return (
    <LoadingContext.Provider
      value={{
        isLoading: activeRequests > 0,
        startLoading,
        stopLoading,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
};

export const useGlobalLoading = () => useContext(LoadingContext);
