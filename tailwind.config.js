/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: '#002F5C', // Legacy Navy (used by form components)
          light: '#1a4573',
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: '#FFC736', // Legacy Gold (used by form components)
          light: '#FFD469',
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        gray: {
          50: '#F4F4F4',
          100: '#E9E9E9',
        },
        // Canonical brand tokens for V2 design
        navy: {
          DEFAULT: '#001F3F',
          light: '#003366',
          dark: '#001529',
        },
        gold: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
        },
        cream: '#FFFBF5',
        sage: '#F8FAF6',
        lightGray: '#F5F5F5',
        charcoal: '#1A1A1A',
        customGray: '#DAE0E7',
        'surface-band': '#deebf8',
        'surface-card': '#f4f8fd',
        'text-muted': '#4b5d76',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'font-loading': {
          '0%': { opacity: '0.6' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(245,158,11,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(245,158,11,0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'font-loading': 'font-loading 0.3s ease-in-out',
        'fade-in-up': 'fadeInUp 1s ease-out forwards',
        'scale-in': 'scaleIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      screens: {
        'sm': '577px',    // Tablet
        'md': '1025px',   // Desktop
        'lg': '1441px',   // Large desktop
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],       // Legacy (form components)
        body: ['Open Sans', 'system-ui', 'sans-serif'],     // Legacy (form components)
        // Canonical brand fonts for V2 design
        serif: ['Fraunces', 'Georgia', 'serif'],
        'sans-jakarta': ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        cursive: ['Caveat', 'cursive'],
      },
      maxWidth: {
        'content': '1320px',
        'text': '900px',
      },
      boxShadow: {
        'luxury': '0 20px 60px -15px rgba(0,31,63,0.2), 0 10px 30px -10px rgba(245,158,11,0.15)',
        'glow': '0 10px 40px -10px rgba(245,158,11,0.4), 0 0 20px rgba(245,158,11,0.2)',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'inherit',
            'ul > li': {
              marginTop: '0.5em',
              marginBottom: '0.5em',
            },
            'ol > li': {
              marginTop: '0.5em',
              marginBottom: '0.5em',
            },
            a: {
              color: 'inherit',
              textDecoration: 'none',
            },
            blockquote: {
              borderLeftColor: 'var(--accent)',
              backgroundColor: 'rgba(var(--primary), 0.05)',
              borderRadius: '0 0.5rem 0.5rem 0',
              padding: '0.5rem 1rem',
            },
            table: {
              width: '100%',
            },
            th: {
              backgroundColor: 'rgba(var(--primary), 0.05)',
              padding: '0.5rem',
            },
            td: {
              padding: '0.5rem',
              borderColor: 'rgba(var(--border), 1)',
            },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};