import { createTheme } from '@mui/material/styles';

// Brand tokens — kept in sync with tailwind.config.js (green/navy scales).
const brand = {
  green600: '#1C4532',
  green50: '#EAF3EE',
  green100: '#CFE4D8',
  navy600: '#37517E',
  gray50: '#F7FAFC',
  gray100: '#EDF2F7',
  gray300: '#CBD5E0',
  gray600: '#718096',
  gray900: '#171923',
};

const theme = createTheme({
  palette: {
    primary: {
      main: brand.green600,
    },
    secondary: {
      main: brand.navy600,
    },
    error: {
      main: '#DC2626',
    },
    warning: {
      main: '#D97706',
    },
    success: {
      main: '#16A34A',
    },
    info: {
      main: '#2563EB',
    },
    background: {
      default: brand.gray50,
      paper: '#FFFFFF',
    },
    text: {
      primary: brand.gray900,
      secondary: brand.gray600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
    h1: { fontFamily: '"Raleway", sans-serif' },
    h2: { fontFamily: '"Raleway", sans-serif' },
    h3: { fontFamily: '"Raleway", sans-serif' },
    h4: { fontFamily: '"Raleway", sans-serif' },
    h5: { fontFamily: '"Raleway", sans-serif' },
    h6: { fontFamily: '"Raleway", sans-serif' },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: `1px solid ${brand.gray100}`,
          borderRadius: 12,
          backgroundColor: '#FFFFFF',
          '& .MuiDataGrid-cell': {
            color: brand.gray900,
            borderColor: brand.gray100,
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: brand.gray50,
            color: brand.gray900,
            fontWeight: 700,
            borderColor: brand.gray100,
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor: brand.green50,
          },
          '& .MuiCheckbox-root': {
            color: brand.green600,
          },
          '& .Mui-selected': {
            backgroundColor: `${brand.green100} !important`,
            color: brand.green600,
          },
        },
      },
    },
  },
});

export default theme;
