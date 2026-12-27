import { createTheme } from "@mui/material/styles";

/**
 * Material UI theme aligned with the application's design tokens.
 */
export const appMuiTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1a8917",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0f172a",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    text: {
      primary: "#0f172a",
      secondary: "#64748b",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
});
