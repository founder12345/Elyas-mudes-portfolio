export default {
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  devIndicators: false,
  experimental: { cpus: 3 },
};
