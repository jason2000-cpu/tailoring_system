import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1C4532', // Replace with your primary color
    },
    secondary: {
      main: '#37517e', // Replace with your secondary color
    },
    error: {
      main: '#E53935', // Replace with your error color
    },
    background: {
      default: '#718096', // Replace with your preferred background color
    },
  },
  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: 'none',
          backgroundColor: '#FFFFFF', // Table background color
          '& .MuiDataGrid-cell': {
            color: '#333333', // Cell text color
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#1A73E8', // Header background color
            color: '#FFFFFF', // Header text color
            fontWeight: 'bold',
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor: '#E5E4E2', // Row hover color
          },
          '& .MuiCheckbox-root': {
            color: '#1C4532', // Checkbox color
          },
          '& .Mui-selected': {
            backgroundColor: '#D3D3D3 !important', // Selected row background color
            color: '#1A73E8', // Selected row text color
          },
        },
      },
    },
  },
});

export default theme;
