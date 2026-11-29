/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true }, // photos come from many hosts (ImgBB, Unsplash...) - we use plain <img>
};
export default nextConfig;
