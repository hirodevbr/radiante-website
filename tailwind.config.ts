import type { Config } from 'tailwindcss';

const config: Config = {
	content: [
		'./app/**/*.{ts,tsx,mdx}',
		'./components/**/*.{ts,tsx}',
		'./content/**/*.{md,mdx}',
	],
	darkMode: ['class'],
	theme: {
		extend: {
			colors: {
				radiante: {
					bg: '#0B0D10',
					card: '#0F1318',
					primary: '#FF4655', // vermelho Valorant
					secondary: '#00E5C3',
					muted: '#7A8C99',
				},
			},
			boxShadow: {
				'neon': '0 0 20px rgba(255, 70, 85, 0.5)',
				'neon-teal': '0 0 16px rgba(0, 229, 195, 0.4)',
			},
			backgroundImage: {
				'grid': 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)',
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
};

export default config;


