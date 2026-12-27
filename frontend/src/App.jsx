import React from "react";
import { RouterProvider } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import "./theme/tokens.css";
import { appMuiTheme } from "./theme";
import { LoadingProvider } from "./context/LoadingContext";
import { router } from "./routes";

function App() {
  return (
    <ThemeProvider theme={appMuiTheme}>
      <CssBaseline />
      <LoadingProvider>
        <RouterProvider router={router} />
      </LoadingProvider>
    </ThemeProvider>
  );
}

export default App;
