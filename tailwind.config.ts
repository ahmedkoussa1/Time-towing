import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0E0F1A',
        card: '#161825',
        ink: '#F8FAFC',
        muted: '#94A3B8',
        line: '#2D3142',
        primary: '#8C9AFF',
        'primary-dark': '#6B7BF0',
        accent: '#F59E0B',
        'accent-dark': '#D97706',
        success: '#22C55E',
        danger: '#EF4444',
        border: '#2D3142',
        // shadcn-style names referenced by UI components
        background: '#0E0F1A',
        foreground: '#F8FAFC',
        'primary-foreground': '#0E0F1A',
        secondary: '#161825',
        'secondary-foreground': '#F8FAFC',
        destructive: '#EF4444',
        'destructive-foreground': '#F8FAFC',
        'muted-foreground': '#94A3B8',
        'accent-foreground': '#0E0F1A',
        popover: '#161825',
        'popover-foreground': '#F8FAFC',
        'card-foreground': '#F8FAFC',
        input: '#2D3142',
        ring: '#8C9AFF',
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        sm: '6px',
        lg: '12px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
