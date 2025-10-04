import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // EventEase Monochrome System
        'pure-black': 'hsl(var(--pure-black))',
        'deep-black': 'hsl(var(--deep-black))',
        'charcoal': 'hsl(var(--charcoal))',
        'dark-grey': 'hsl(var(--dark-grey))',
        'mid-grey': 'hsl(var(--mid-grey))',
        'light-grey': 'hsl(var(--light-grey))',
        'off-white': 'hsl(var(--off-white))',
        'pure-white': 'hsl(var(--pure-white))',
        
        // Glass Effects
        'glass-dark': 'hsl(var(--glass-dark))',
        'glass-light': 'hsl(var(--glass-light))',
        
        // Design System Tokens
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        'background-alt': "hsl(var(--background-alt))",
        'foreground-alt': "hsl(var(--foreground-alt))",
        
        surface: "hsl(var(--surface))",
        'surface-hover': "hsl(var(--surface-hover))",
        'surface-glass': "hsl(var(--surface-glass))",
        
        'text-primary': "hsl(var(--text-primary))",
        'text-secondary': "hsl(var(--text-secondary))",
        'text-muted': "hsl(var(--text-muted))",
      },
      spacing: {
        'micro': 'var(--space-micro)',
        'xs': 'var(--space-xs)',
        'sm': 'var(--space-sm)',
        'md': 'var(--space-md)',
        'lg': 'var(--space-lg)',
        'xl': 'var(--space-xl)',
        '2xl': 'var(--space-2xl)',
        '3xl': 'var(--space-3xl)',
        '4xl': 'var(--space-4xl)',
        '5xl': 'var(--space-5xl)',
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)', 
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
      },
      boxShadow: {
        'elegant': 'var(--shadow-elegant)',
        'soft': 'var(--shadow-soft)',
        'glow': 'var(--glow-white)',
        'glow-subtle': 'var(--glow-subtle)',
      },
      transitionTimingFunction: {
        'cinema': 'var(--ease-cinema)',
        'premium': 'var(--ease-premium)',
        'bounce': 'var(--ease-bounce)',
      },
      keyframes: {
        // Accordion animations
        "accordion-down": {
          from: { height: "0", opacity: "0" },
          to: { height: "var(--radix-accordion-content-height)", opacity: "1" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)", opacity: "1" },
          to: { height: "0", opacity: "0" }
        },
        
        // Premium reveal animations
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "scale-fade": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        },
        "slide-right": {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        "slide-left": {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        
        // Morphing & drawing
        "draw-line": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" }
        },
        "morph-blob": {
          "0%, 100%": { borderRadius: "60% 40% 30% 70%" },
          "50%": { borderRadius: "30% 60% 70% 40%" }
        },
        
        // Floating & ambient
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" }
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px hsl(var(--pure-white) / 0.1)" },
          "50%": { boxShadow: "0 0 40px hsl(var(--pure-white) / 0.3)" }
        },
        
        // Text effects
        "type-cursor": {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" }
        }
      },
      animation: {
        // Core animations
        "accordion-down": "accordion-down 0.3s var(--ease-premium)",
        "accordion-up": "accordion-up 0.3s var(--ease-premium)",
        
        // Reveal animations
        "fade-up": "fade-up 0.6s var(--ease-cinema)",
        "fade-down": "fade-down 0.6s var(--ease-cinema)",
        "scale-fade": "scale-fade 0.5s var(--ease-premium)",
        "slide-right": "slide-right 0.6s var(--ease-cinema)",
        "slide-left": "slide-left 0.6s var(--ease-cinema)",
        
        // Drawing & morphing
        "draw-line": "draw-line 2s var(--ease-cinema)",
        "morph-blob": "morph-blob 8s ease-in-out infinite",
        
        // Ambient animations
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        
        // Text effects
        "type-cursor": "type-cursor 1s infinite",
        
        // Staggered reveals
        "stagger-1": "fade-up 0.6s var(--ease-cinema) 0.1s both",
        "stagger-2": "fade-up 0.6s var(--ease-cinema) 0.2s both",
        "stagger-3": "fade-up 0.6s var(--ease-cinema) 0.3s both",
        "stagger-4": "fade-up 0.6s var(--ease-cinema) 0.4s both"
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
