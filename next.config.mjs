/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The home page is a ready-made page in public/ (the door, and one page that scrolls through the 3D room).
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [
      // The name changes whenever the content does, so it can be kept for good.
      { source: "/code/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Pictures, light and songs: kept for a day, then checked in the background.
      ...["/img/:f*", "/stills/:f*", "/door/:f*", "/room/light/:f*", "/room/small/:f*", "/room/tex/:f*", "/room/songs/:f*", "/room/phone/:f*", "/room/kit/:f(.*\\.json)", "/fonts/:f*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
    ];
  },
};

export default nextConfig;
