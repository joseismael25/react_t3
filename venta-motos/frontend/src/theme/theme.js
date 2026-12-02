import { createTheme, alpha } from '@mui/material/styles';

const orange = '#F97316';
const navy = '#111827';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: navy, dark: '#080D18', light: '#344155', contrastText: '#FFFFFF' },
    secondary: { main: orange, dark: '#EA580C', light: '#FDBA74', contrastText: '#FFFFFF' },
    background: { default: '#F5F6F8', paper: '#FFFFFF' },
    text: { primary: '#151B26', secondary: '#667085' },
    success: { main: '#15803D' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontWeight: 850, letterSpacing: '-0.045em', lineHeight: 1.02 },
    h2: { fontWeight: 800, letterSpacing: '-0.035em' },
    h3: { fontWeight: 800, letterSpacing: '-0.025em' },
    h4: { fontWeight: 800, letterSpacing: '-0.02em' },
    h5: { fontWeight: 750 },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 750, letterSpacing: 0 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { minWidth: 320 },
        '::selection': { backgroundColor: alpha(orange, 0.22) },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 12, minHeight: 42, paddingInline: 18 },
        containedSecondary: { color: '#FFFFFF' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { border: '1px solid #E8EBF0', boxShadow: '0 12px 32px rgba(17,24,39,0.055)' },
      },
    },
    MuiTextField: { defaultProps: { variant: 'outlined', size: 'medium' } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiTableCell: { styleOverrides: { head: { fontWeight: 800, color: '#475467', backgroundColor: '#F8FAFC' } } },
  },
});
