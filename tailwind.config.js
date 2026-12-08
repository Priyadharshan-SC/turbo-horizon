/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Oswald"', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#080A0D',
        'slate-deep': '#10151B',
        panel: '#141A22',
        elevated: '#1A222C',
        'amber-signal': '#F5C518',
        'amber-deep': '#D8A900',
        'tech-blue': '#3478A8',
        'tactical-success': '#55C58B',
      },
      spacing: {
        '4.5': '1.125rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },
      opacity: {
        '6': '0.06',
        '8': '0.08',
        '12': '0.12',
      },
    },
  },
  plugins: [],
};
