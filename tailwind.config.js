/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./index.html',
		'./src/**/*.{js,ts,jsx,tsx,html}',
	],
	theme: {
		extend: {
			colors: {
				'dark-bg': '#242424',
				'dark-text': 'rgba(255,255,255,0.87)',
				'dark-muted': '#9aa0a6',
				'dark-accent': '#646cff',
				'dark-border': '#2b2b2b',
				'dark-surface': '#1a1a1a',
			},
		},
	},
	plugins: [],
}
