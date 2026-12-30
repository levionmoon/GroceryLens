export const palettes = {
  light: {
    background: '#FAFAFA',
    surface: '#FFFFFF',
    tint: '#E8F0FA',
    divider: '#DFE4EA',
    text: '#161F2B',
    secondary: '#48596D',
    border: '#788595',
    primary: '#24558A',
    pressed: '#193D66',
    onPrimary: '#FFFFFF',
    savings: '#18794E',
  },
  dark: {
    background: '#121417',
    surface: '#1E242B',
    tint: '#223449',
    divider: '#333B45',
    text: '#F5F7FA',
    secondary: '#BAC6D6',
    border: '#798899',
    primary: '#A8C8F0',
    pressed: '#84ACDD',
    onPrimary: '#10253D',
    savings: '#77D7A8',
  },
};

export const typography = {
  brand: { fontSize: 29, fontWeight: '700', letterSpacing: -0.8 },
  heading: { fontSize: 22, fontWeight: '700', letterSpacing: -0.4 },
  price: { fontSize: 18, fontWeight: '700' },
  detail: { fontSize: 15 },
  caption: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 36, fontWeight: '700', letterSpacing: -1 },
  body: { fontSize: 17 },
  button: { fontSize: 17, fontWeight: '600' },
} as const;

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { control: 16, tile: 24 };
export const touch = { minimum: 48, primary: 56 };
