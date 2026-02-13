export const theme = {
  colors: {
    primary: '#2563EB',       
    primaryDark: '#1D4ED8',  
    secondary: '#F97316',     
    background: '#F3F4F6',  
    surface: '#FFFFFF',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    success: '#16A34A',
    error: '#DC2626',
    textLight: '#FFFFFF',
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  borderRadius: {
    s: 10,
    m: 16,
    l: 24,
    round: 999,
  },
  shadows: {
    card: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    button: {
      shadowColor: '#6C63FF',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    }
  },
  typography: {
    h1: { fontSize: 28, fontWeight: '700' as const, letterSpacing: 0.5 },
    h2: { fontSize: 24, fontWeight: '600' as const },
    h3: { fontSize: 20, fontWeight: '600' as const },
    body: { fontSize: 16, lineHeight: 24 },
    caption: { fontSize: 12, color: '#999' },
  }
};
