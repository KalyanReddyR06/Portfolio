/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: 'var(--bg-primary)',
                card: 'var(--bg-card)',
                primary: 'var(--accent-primary)',
                secondary: 'var(--accent-secondary)',
                txt: {
                    primary: 'var(--text-primary)',
                    muted: 'var(--text-muted)',
                },
                border: 'var(--border-color)',
            }
        },
    },
    plugins: [],
}
