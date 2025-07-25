// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hizoopy.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};
