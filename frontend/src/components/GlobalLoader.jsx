import React from "react";
import { Box, CircularProgress, LinearProgress, Paper, Typography } from "@mui/material";
import { useGlobalLoading } from "../hooks";

/**
 * Global network loader powered by Material UI LinearProgress and floating status pill.
 */
const GlobalLoader = () => {
  const { isLoading } = useGlobalLoading();

  if (!isLoading) return null;

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      >
        <LinearProgress color="primary" />
      </Box>
      <Paper
        elevation={6}
        aria-live="polite"
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 9999,
          display: "inline-flex",
          alignItems: "center",
          gap: 1.25,
          px: 1.75,
          py: 1,
          borderRadius: 999,
          bgcolor: "rgba(15, 23, 42, 0.9)",
          color: "#ffffff",
          pointerEvents: "none",
        }}
      >
        <CircularProgress size={16} thickness={5} color="primary" />
        <Typography variant="body2" fontWeight={500}>
          Loading...
        </Typography>
      </Paper>
    </>
  );
};

export default GlobalLoader;
