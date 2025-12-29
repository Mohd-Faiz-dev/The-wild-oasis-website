/** @type {import('next').NextConfig} */
// const nextConfig = {};
const nextConfig = {
  // webpack: (config) => {
  //   config.externals = [
  //     ...config.externals,
  //     { "@supabase/supabase-js": "commonjs @supabase/supabase-js" },
  //   ];
  //   return config;
  // },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "npxbzmjceqbmzmvnivto.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  // output: "export",
};

// module.exports = nextConfig;

export default nextConfig;
