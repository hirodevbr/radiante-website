/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'images-ext-1.discordapp.net',
			},
		],
	},
};

export default nextConfig;


