/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}', './node_modules/flowbite/**/*.js'],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fef5ee',
                    100: '#fde9d6',
                    200: '#facfad',
                    300: '#f7ad78',
                    400: '#f38041',
                    500: '#f0601d',
                    600: '#e14713',
                    700: '#ba3512',
                    800: '#942c16',
                    900: '#782715',
                    950: '#411109',
                },
            },
        },
    },
    plugins: [require('flowbite/plugin')],
}
