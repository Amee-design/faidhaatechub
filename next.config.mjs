/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["images.unsplash.com", "images.pexels.com"],
  },
  // Old URLs from the previous site point to their new homes.
  async redirects() {
    return [
      { source: "/projects", destination: "/impact", permanent: true },
      { source: "/partners", destination: "/impact", permanent: true },
      { source: "/programs", destination: "/services#training", permanent: true },
      { source: "/innovation", destination: "/services", permanent: true },
      { source: "/inclusion", destination: "/about", permanent: true },
      { source: "/join", destination: "/contact?topic=Joining%20a%20cohort", permanent: true },
    ];
  },
};

export default nextConfig;
