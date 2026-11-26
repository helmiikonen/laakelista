
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#203B5A",
      light: "#3979A8",
      dark: "#152A41",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#6D91B2",
    },

    background: {
      default: "#F2F6FA",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#263445",
      secondary: "#667789",
    },

    divider: "#DCE5EE",

    error: {
      main: "#C94C4C",
    },

    success: {
      main: "#388568",
    },

    warning: {
      main: "#D69A36",
    },

    action: {
      disabled: "#8493A1",
      disabledBackground: "#E5EBF1",
    },
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Arial", sans-serif',

    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    // Kortit
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          border: "1px solid #E3EAF1",
          boxShadow: "0 2px 8px rgba(32, 59, 90, 0.06)",
          backgroundColor: "#FFFFFF",
          transition: "box-shadow 0.2s ease",

          "&:hover": {
            boxShadow: "0 4px 14px rgba(32, 59, 90, 0.10)",
          },
        },
      },
    },

    // Paper-elementit
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        rounded: {
          borderRadius: 14,
        },
      },
    },

    // Painikkeet
    
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9,
          padding: "9px 18px",
          fontSize: "0.9rem",
          fontWeight: 600,
          textTransform: "none",
          boxShadow: "none",
        },

        contained: {
          "&:hover": {
            boxShadow: "0 2px 6px rgba(32, 59, 90, 0.18)",
          },
          "&.MuiButton-containedPrimary:hover": {
            backgroundColor: "#152A41",
          },
        },

        outlined: {
          borderColor: "#C5D2DF",

          "&:hover": {
            borderColor: "#203B5A",
            backgroundColor: "#F2F6FA",
          },
        },
      },
    },

    // Tekstikentät
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 9,
          backgroundColor: "#FFFFFF",

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#DCE5EE",
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#9EAFBF",
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3979A8",
            borderWidth: 2,
          },
        },

        input: {
          padding: "12px 14px",
        },
      },
    },

    // Tekstikenttien otsikot
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#667789",

          "&.Mui-focused": {
            color: "#3979A8",
          },
        },
      },
    },

    // Lomakekenttien apu- ja virhetekstit
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginLeft: 2,
          fontSize: "0.78rem",
        },
      },
    },

    // Valintaruudut
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: "#9EAFBF",

          "&.Mui-checked": {
            color: "#203B5A",
          },
        },
      },
    },

    // Radiopainikkeet
    MuiRadio: {
      styleOverrides: {
        root: {
          color: "#9EAFBF",

          "&.Mui-checked": {
            color: "#203B5A",
          },
        },
      },
    },

    // Kytkimet
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          "&.Mui-checked": {
            color: "#3979A8",
          },

          "&.Mui-checked + .MuiSwitch-track": {
            backgroundColor: "#3979A8",
            opacity: 0.6,
          },
        },
      },
    },

    // Dialog-ikkunat
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          padding: 1,
        },
      },
    },

    // Välilehdet
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
