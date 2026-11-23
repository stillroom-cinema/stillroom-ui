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
				hostname: "d36td57hve9ohb.cloudfront.net",
			},
		],
		dangerouslyAllowLocalIP: true,
	},
};

export default nextConfig;
