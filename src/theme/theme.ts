import { createTheme, type Shadows } from "@mui/material";

import { palette } from "./palette";

export const theme = createTheme({
  palette,
  shadows: Array(25).fill("none") as Shadows,
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid rgba(255, 255, 255, 0.12)",
        },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          ".MuiTouchRipple-child": {
            filter: "blur(12px) opacity(.5)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "12px",
        },
      },
      defaultProps: {
        centerRipple: false,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
      variants: [
        {
          props: { variant: "outlined", color: "inherit" },

          style: {
            border: "1px solid rgba(255, 255, 255, 0.12)",
          },
        },
      ],
    },
  },
  typography: {
    fontFamily: [
      "Lexend",
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
  },
});
