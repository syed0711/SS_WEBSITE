/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The blog is hidden (src/app/_blog) until it has real articles.
    return [{ source: '/blog', destination: '/', permanent: false }];
  },
};

module.exports = nextConfig; 