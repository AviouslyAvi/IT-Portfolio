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
      // /code/ = the packed scripts. /room/hx/ = the room's model, light data, door and sound kit (build.py puts a hash in each name).
      ...["/code/:file*", "/room/hx/:file*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      })),
      // Pictures, light and songs: kept for a day, then checked in the background.
      // /room/:f(.*\\.webp) = the four screen pictures in the room (daw, roll, site, premonition), now webp.
      ...["/img/:f*", "/stills/:f*", "/door/:f*", "/room/light/:f*", "/room/small/:f*", "/room/tex/:f*", "/room/songs/:f*", "/room/phone/:f*", "/room/:f(.*\\.webp)", "/fonts/:f*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
      // Not listed on purpose (they keep the default, so a new build always wins): index.html, one.js, one.css, door3d.js,
      // /room/room.js, scenes.js, songs.js, sound.js, room-level .json files, /door/door.json.
    ];
  },
};

export default nextConfig;
