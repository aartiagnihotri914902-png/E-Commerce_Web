module.exports = {
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
    darkMode: "class",
    theme: {
        extend: {
            boxShadow: {
                soft: "0 18px 50px rgba(15, 23, 42, 0.08)",
                glow: "0 0 0 1px rgba(59, 130, 246, 0.08), 0 20px 50px rgba(59, 130, 246, 0.12)",
            },
            colors: {
                brand: {
                    50: "#eef6ff",
                    100: "#dbe9ff",
                    200: "#b8d5ff",
                    300: "#8bb7ff",
                    400: "#5a8dff",
                    500: "#3468f0",
                    600: "#2b52d9",
                    700: "#2445ba",
                    800: "#203d99",
                    900: "#1f3a7a",
                },
            },
            boxShadow: {
                soft: "0 15px 40px rgba(15, 23, 42, 0.12)",
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-8px)' },
                },
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
            },
        },
    },
    plugins: [require('@tailwindcss/typography')],
};
