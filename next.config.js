const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build autonome pour Docker (.next/standalone) : image minimale, serveur Node embarque
  output: "standalone",
  //output: 'export',
  // distDir: 'out',
  // Une seule adresse officielle : www.fingec.fr renvoie vers fingec.fr
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.fingec.fr" }],
        destination: "https://fingec.fr/:path*",
        permanent: true,
      },
    ];
  },
  images: {
     unoptimized: true,
     remotePatterns: [
       {
         protocol: "https",
         hostname: "source.unsplash.com",
         pathname: "/**",
       },
       {
         protocol: "https",
         hostname: "images.unsplash.com",
         pathname: "/**",
       },
       {
         protocol: "https",
         hostname: "ext.same-assets.com",
         pathname: "/**",
       },
       {
         protocol: "https",
         hostname: "ugc.same-assets.com",
         pathname: "/**",
       },
     ],
   },
  turbopack: {
    root: path.join(__dirname),
  },
   typescript: {
     ignoreBuildErrors: true,
   },
};

module.exports = nextConfig;