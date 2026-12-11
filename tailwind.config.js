import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.js',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: {
                    DEFAULT: '#00A5B7',
                    50:  '#eefbfc',
                    100: '#d4f4f8',
                    200: '#aee8f0',
                    300: '#76d6e4',
                    400: '#33c2d1',
                    500: '#00a5b7',
                    600: '#008b9b',
                    700: '#006e7a',
                    800: '#065761',
                    900: '#011f5e',
                    950: '#011540',
                },
                surface: {
                    DEFAULT: '#F4FAFB',
                    card:    '#FFFFFF',
                    border:  '#D8ECEE',
                },
                slate: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                    400: '#94a3b8',
                    500: '#64748b',
                    600: '#475569',
                    700: '#334155',
                    800: '#1e293b',
                    850: '#172033',
                    900: '#0f172a',
                    950: '#020617',
                }
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(1, 31, 94, 0.06), 0 10px 20px -2px rgba(0, 165, 183, 0.05)',
                'glow': '0 0 15px rgba(0, 165, 183, 0.3)',
            }
        },
    },

    plugins: [forms],
};

