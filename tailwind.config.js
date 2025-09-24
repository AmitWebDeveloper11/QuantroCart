module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep forest trust
        primary: {
          DEFAULT: "#2D5A3D", // forest-700
          50: "#F0F5F2", // forest-50
          100: "#D9E5DC", // forest-100
          200: "#B3CCB9", // forest-200
          300: "#8DB396", // forest-300
          400: "#679A73", // forest-400
          500: "#2D5A3D", // forest-500
          600: "#245140", // forest-600
          700: "#1B3D30", // forest-700
          800: "#122920", // forest-800
          900: "#091510", // forest-900
        },
        // Secondary Colors - Sage wisdom
        secondary: {
          DEFAULT: "#8FAE8B", // sage-500
          50: "#F6F9F6", // sage-50
          100: "#E8F0E7", // sage-100
          200: "#D1E1CF", // sage-200
          300: "#BAD2B7", // sage-300
          400: "#A3C39F", // sage-400
          500: "#8FAE8B", // sage-500
          600: "#729B6F", // sage-600
          700: "#558853", // sage-700
          800: "#387537", // sage-800
          900: "#1B621B", // sage-900
        },
        // Accent Colors - Warm craft
        accent: {
          DEFAULT: "#D4A574", // craft-500
          50: "#FBF8F4", // craft-50
          100: "#F5EEDF", // craft-100
          200: "#EBDDBF", // craft-200
          300: "#E1CC9F", // craft-300
          400: "#D7BB7F", // craft-400
          500: "#D4A574", // craft-500
          600: "#C6945D", // craft-600
          700: "#B88346", // craft-700
          800: "#AA722F", // craft-800
          900: "#9C6118", // craft-900
        },
        // Background Colors
        background: "#FEFCF8", // organic-cotton
        surface: "#F7F4F0", // natural-linen
        // Text Colors
        text: {
          primary: "#2C3E2F", // rich-earth
          secondary: "#6B7B6E", // soft-stone
        },
        // Status Colors
        success: {
          DEFAULT: "#4A7C59", // growth-green-500
          50: "#F2F7F4", // growth-green-50
          100: "#E0EDE3", // growth-green-100
          200: "#C1DBC7", // growth-green-200
          300: "#A2C9AB", // growth-green-300
          400: "#83B78F", // growth-green-400
          500: "#4A7C59", // growth-green-500
          600: "#3E6A4A", // growth-green-600
          700: "#32583B", // growth-green-700
          800: "#26462C", // growth-green-800
          900: "#1A341D", // growth-green-900
        },
        warning: {
          DEFAULT: "#B8860B", // honey-amber-500
          50: "#FDF9F0", // honey-amber-50
          100: "#FAF0D9", // honey-amber-100
          200: "#F5E1B3", // honey-amber-200
          300: "#F0D28D", // honey-amber-300
          400: "#EBC367", // honey-amber-400
          500: "#B8860B", // honey-amber-500
          600: "#9A7109", // honey-amber-600
          700: "#7C5C07", // honey-amber-700
          800: "#5E4705", // honey-amber-800
          900: "#403203", // honey-amber-900
        },
        error: {
          DEFAULT: "#A0522D", // clay-concern-500
          50: "#F8F3F0", // clay-concern-50
          100: "#F0E2D9", // clay-concern-100
          200: "#E1C5B3", // clay-concern-200
          300: "#D2A88D", // clay-concern-300
          400: "#C38B67", // clay-concern-400
          500: "#A0522D", // clay-concern-500
          600: "#864526", // clay-concern-600
          700: "#6C381F", // clay-concern-700
          800: "#522B18", // clay-concern-800
          900: "#381E11", // clay-concern-900
        },
      },
      fontFamily: {
        // Headlines - Modern clarity with trust
        inter: ['Inter', 'sans-serif'],
        // Body - Exceptional readability
        'source-sans': ['Source Sans 3', 'sans-serif'],
        // Accents - Serif warmth for special content
        crimson: ['Crimson Text', 'serif'],
        // Default sans
        sans: ['Source Sans 3', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(45, 90, 61, 0.06)',
        'natural': '0 4px 20px rgba(45, 90, 61, 0.08)',
        'organic': '0 8px 30px rgba(45, 90, 61, 0.12)',
      },
      borderRadius: {
        'sm': '0.25rem',
        'DEFAULT': '0.5rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      transitionDuration: {
        '300': '300ms',
      },
      transitionTimingFunction: {
        'natural': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'gentle-bounce': 'gentleBounce 300ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        gentleBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
      },
    },
  },
  plugins: [],
}