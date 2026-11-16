/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "localhost",
			},
			{
				protocol: "https",
				hostname: "cloudflare-b2.svsccodes.workers.dev",
			},
		],
		dangerouslyAllowLocalIP: true,
	},
};

export default nextConfig;
