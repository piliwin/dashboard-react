import { createTheme } from "@mui/material";
import { deepPurple, grey } from "@mui/material/colors";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: deepPurple,
      background: {
        default: mode === "light" ? grey[100] : "#121212",
      },
    },
  });
