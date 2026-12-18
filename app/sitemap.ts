import type { MetadataRoute } from "next";

const baseUrl = "https://missionts.com";

const coreRoutes = [
  "",
  "/services",
  "/industries",
  "/resources",
  "/about",
  "/contact",
  "/legal",
  "/managed-it",
  "/cybersecurity",
  "/networking",
  "/mission-connect",
  "/vcio",
  "/structured-cabling-security",
  "/security-camera-systems",
  "/kokomo-in",
  "/peru-in",
  "/managed-it-central-indiana",
  "/support-stats",

  "/kokomo-cybersecurity",
  "/kokomo-networking",
  "/kokomo-microsoft-365",
  "/kokomo-structured-cabling",
  "/kokomo-security-installation",
  "/kokomo-business-phone-systems",
  "/healthcare",
  "/cyber-insurance-readiness-checklist",
];

const resourceSlugs = [
  "90-day-plan", "backed-up-or-synced", "break-fix-vs-managed", "business-email-compromise",
  "co-managed-it", "cyber-insurance-questionnaires", "cyber-insurance-small-business", "dark-web-monitoring", "edr-and-mdr",
  "first-hour-ransomware", "getting-started-ai-for-business", "howard-county-internet", "indiana-breach-notification", "indiana-tech-grants",
  "intune-business", "it-onboarding-transition", "it-provider-response-and-resolution-time", "it-support-carmel", 
  "it-support-lafayette", "it-support-logansport", "it-support-noblesville", "it-support-peru",
  "it-support-tipton", "it-support-westfield", "managed-it-contract", "managed-it-cost-per-user",
  "managed-it-services-law-firms", "managed-it-small-manufacturers",
  "mfa-app-text-key", "microsoft-365-setup", "more-than-helpdesk", "msp-vs-internal-it", "network-closet",
  "outgrown-computer-guy", "passkeys", "password-managers-small-teams", "physical-security",
  "physical-security-cybersecurity", "proactive-it", "questions-for-an-msp", "security-awareness-training",
  "security-baseline", "switch-msps-without-downtime", "test-backup-restore", "three-two-one-backup",
  "unique-passwords", "what-is-a-vcio", "what-is-phishing", "why-antivirus-isnt-enough",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...coreRoutes.map((route) => ({ url: `${baseUrl}${route}` })),
    ...resourceSlugs.map((slug) => ({ url: `${baseUrl}/resources/${slug}` })),
  ];
}

