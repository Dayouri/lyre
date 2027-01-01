/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
            },
            colors: {
                page: 'rgb(var(--page) / <alpha-value>)',
                panel: 'rgb(var(--panel) / <alpha-value>)', // tuner body
                well: 'rgb(var(--well) / <alpha-value>)', // graph area
                line: 'rgb(var(--line) / <alpha-value>)', // hairlines
                track: 'rgb(var(--track) / <alpha-value>)', // slider and meter tracks
                soft: 'rgb(var(--soft) / <alpha-value>)', // secondary text
                ink: 'rgb(var(--ink) / <alpha-value>)', // primary text
                accent: 'rgb(var(--accent) / <alpha-value>)', // main button, sliders, meter
            },
        },
    },
};
