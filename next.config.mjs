/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["next-mdx-remote"],
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  // The gallery was removed; keep old links and bookmarks working.
  async redirects() {
    return [{ source: "/gallery", destination: "/", permanent: true }];
  },
};

export default nextConfig;
