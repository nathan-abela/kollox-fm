import type { NextConfig } from "next";

import { REPO_NAME, USE_CUSTOM_DOMAIN } from "./src/config/site";

const isProd = process.env.NODE_ENV === "production";
const basePath = isProd && !USE_CUSTOM_DOMAIN ? `/${REPO_NAME}` : "";

const nextConfig: NextConfig = {
	basePath,
	assetPrefix: basePath,
	output: "export",
	images: {
		unoptimized: true,
	},
	agentRules: false, // Stops `next dev` from adding its own instructions to AGENTS.md
};

export default nextConfig;
