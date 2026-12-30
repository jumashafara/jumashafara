import type { NextConfig } from "next";

const API = process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://api.jumashafara.dataidea.org";

const nextConfig: NextConfig = {
  // The pictures are already small. Resizing them on each visit made them show up seconds late.
  images: { unoptimized: true },
  output: "standalone",
  async redirects() {
    // Addresses from the previous site that people may have saved or shared.
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/blog/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/blog/posts/01-statistical-concepts", destination: "/blog/7-basic-statistics-concepts-every-data-scientist-should-know", permanent: true },
      { source: "/blog/posts/02-learning-how-to-learn", destination: "/blog/what-teaching-programming-taught-me-about-learning--lessons-from-learning-how-to-learn", permanent: true },
      { source: "/blog/category/:name", destination: "/blog", permanent: true },
      { source: "/projects/dataidea-logger", destination: "/projects", permanent: true },
      { source: "/admin/:path*", destination: `${API}/admin/`, permanent: false },
    ];
  },
};

export default nextConfig;
