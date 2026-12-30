import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dirección corta para el juego de public/burbuchicle
  async redirects() {
    return [{ source: "/burbuchicle", destination: "/burbuchicle/index.html", permanent: false }];
  },
};

export default nextConfig;
