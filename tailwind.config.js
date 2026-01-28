/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e3f2fd',
                    100: '#bbdefb',
                    200: '#90caf9',
                    300: '#64b5f6',
                    400: '#42a5f5',
                    500: '#2196f3',
                    600: '#1e88e5',
                    700: '#1976d2',
                    800: '#1565c0',
                    900: '#0d47a1',
                },
                glucose: {
                    critical: '#d32f2f',
                    low: '#f57c00',
                    normal: '#388e3c',
                    high: '#f57c00',
                    veryhigh: '#d32f2f',
                },
                background: {
                    light: '#ffffff',
                    dark: '#121212',
                },
            },
            fontFamily: {
                regular: ['Roboto-Regular'],
                medium: ['Roboto-Medium'],
                bold: ['Roboto-Bold'],
            },
        },
    },
    plugins: [],
};
