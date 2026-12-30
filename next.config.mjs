const canonicalOrigin = "https://missionts.com";
const legacyHost = [{ type: "host", value: "(?:www\\.)?missionmsp\\.in" }];

const movedPages = {
  "/about-us": "/about",
  "/get-started": "/contact",
  "/solutions": "/industries",
  "/food-services": "/industries",
  "/nonprofits": "/industries",
  "/retail": "/industries",
  "/physical-security": "/structured-cabling-security",
  "/support": "/contact",
  "/what-is-a-vcio": "/resources/what-is-a-vcio",
  "/kokomo-managed-it": "/kokomo-in",
  "/resources/it-support-kokomo": "/kokomo-in",
};

const canonicalizeHost = (has) => ({
  source: "/:path*",
  has,
  destination: `${canonicalOrigin}/:path*`,
  statusCode: 301,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      ...Object.entries(movedPages).map(([source, destination]) => ({
        source,
        destination: `${canonicalOrigin}${destination}`,
        statusCode: 301,
      })),
      canonicalizeHost([{ type: "host", value: "www\\.missionts\\.com" }]),
      canonicalizeHost(legacyHost),
    ];
  },
};

export default nextConfig;
