/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["next-mdx-remote"],
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  // Keep old links and bookmarks working: the gallery is gone, and the résumé is a page
  // that prints to PDF, no longer a file.
  async redirects() {
    return [
      { source: "/gallery", destination: "/", permanent: true },
      { source: "/resume.pdf", destination: "/resume", permanent: true },
    ];
  },
};

export default nextConfig;
