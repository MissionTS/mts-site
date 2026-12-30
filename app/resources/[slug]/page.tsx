import { withSeoMetadata } from "@/lib/seo";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/StructuredData";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { KnowledgeArticle } from "@/components/KnowledgeArticle";
import { LawOfficeManagedITArticle } from "@/components/LawOfficeManagedITArticle";
import { ManufacturingManagedITArticle } from "@/components/ManufacturingManagedITArticle";

const checklists: Record<string, { category: string; title: string; intro: string; items: string[]; publishedAt?: string; modifiedAt?: string }> = {
  "getting-started-ai-for-business": { category: "AI for Business", title: "Getting Started with AI for Your Business Toolkit", intro: "Getting started with AI for your business is easier when you begin with one useful workflow, clear rules for company information, and a way to measure results. This practical toolkit takes small businesses from a first pilot to more connected, well-managed AI use.", items: ["Choose one repeatable task with a clear business outcome and a human owner.", "Check the AI tool’s account, privacy, retention, and data-use settings before entering company information.", "Write down what information may be used, what must stay out, and who reviews AI-generated work.", "Test the pilot with representative examples and compare its results with your current process.", "Track time, accuracy, rework, staff adoption, and any risks or exceptions.", "Expand only after the pilot meets agreed quality and security expectations."] },
  "managed-it-services-law-firms": { category: "Managed IT", title: "Best Managed IT for Small Law Offices Compared", intro: "Compare managed IT services for law firms by security, response, data protection, cloud support, and service scope to find the right fit for a small practice.", items: ["Compare break-fix, managed, co-managed, and specialist-supported models.", "Review security ownership, including accounts, devices, backups, and incident preparation.", "Define response targets, escalation, and staff updates in writing.", "Clarify how the provider works with legal software vendors and outside advisors.", "Compare agreement scope, project costs, and transition assistance."] },
  "managed-it-small-manufacturers": { category: "Managed IT", title: "How to Choose Managed IT Services for Small Manufacturers", intro: "A practical guide to choosing managed IT services for small businesses, with clear advice on support coverage, software updates, and security around production.", items: ["Map the business and production systems your team depends on.", "Get support hours and response targets in writing.", "Understand how software updates are tested and coordinated.", "Confirm the contract scope, exclusions, and vendor responsibilities.", "Ask how technology planning fits your operations and budget."] },
  "it-provider-response-and-resolution-time": { category: "Managed IT", title: "How Quickly Should Your IT Provider Respond and Resolve Problems?", intro: "Understand response versus resolution time, what to ask an IT provider, and how Mission’s less-than-10-minute response target and one-hour resolution SLO work.", items: ["Confirm whether response means acknowledgment, triage, or active troubleshooting.", "Ask which priority levels and coverage hours the service objectives apply to.", "Find out how the resolution clock starts and what counts as resolved.", "Clarify how vendor delays, onsite work, and customer approvals affect timing.", "Agree how often the provider will update you while an issue is open.", "Review response and resolution trends separately during service reviews."] },

  "physical-security-cybersecurity": { category: "Cybersecurity", title: "Why Physical Security Is Part of Cybersecurity", intro: "A stolen badge, unlocked closet, or exposed camera can create the same kind of access problem as a compromised password. Strong security connects the physical and digital layers.", items: ["Inventory doors, server rooms, network closets, workstations, and other sensitive areas.", "Review who can enter each space and remove access that no longer matches a person’s role.", "Protect cameras, access controllers, switches, and other security devices with strong accounts and updates.", "Connect physical events with digital incident response so teams know when to preserve footage and logs.", "Train staff to report tailgating, lost badges, unattended devices, and suspicious activity.", "Review physical and cybersecurity controls together during quarterly risk planning."] },
  "security-baseline": { category: "Cybersecurity", title: "The Practical Security Baseline", intro: "Use this as a first-pass review of the safeguards that protect people, systems, and customer trust.", items: ["Turn on multifactor authentication for every user and administrator.", "Confirm endpoint protection, patching, and encryption are active on every managed device.", "Review admin accounts and remove access people no longer need.", "Test backups by restoring a real file, not just checking that a job completed.", "Run a short phishing and incident-reporting refresher with staff.", "Write down who makes the call if an account, device, or mailbox is compromised."] },
  "microsoft-365-setup": { category: "Microsoft 365", title: "A calmer Microsoft 365 setup", intro: "A focused checklist for making Microsoft 365 easier to use and safer to manage.", items: ["Choose a clear naming and ownership pattern for Teams and SharePoint sites.", "Review guest access, external sharing, and inactive accounts.", "Standardize MFA, sign-in policies, and device enrollment.", "Define where files belong so staff are not emailing duplicate versions.", "Create retention, backup, and recovery expectations for critical data.", "Give users a short guide for Teams, OneDrive, and reporting suspicious messages."] },
  "proactive-it": { category: "Managed IT", title: "What proactive IT actually looks like", intro: "Use this checklist to see whether your IT program is preventing surprises, or simply reacting to them.", items: ["Maintain an accurate inventory of users, devices, software, and warranties.", "Patch operating systems, browsers, applications, and network equipment on a regular cadence.", "Review alerts and recurring tickets for patterns that deserve a permanent fix.", "Track device age and plan replacements before productivity is affected.", "Keep current diagrams, credentials, vendors, and escalation contacts documented.", "Hold a recurring roadmap conversation tied to business priorities and budget."] },
  "physical-security": { category: "Physical security", title: "Cameras and access control, connected", intro: "A practical walkthrough for planning a physical security system that works as one connected layer.", items: ["Map entrances, sensitive areas, delivery points, and after-hours activity.", "Choose camera views, retention, lighting, and privacy zones for each area.", "Confirm network, PoE, bandwidth, and power requirements before installation.", "Define door groups, schedules, visitor handling, and emergency access.", "Assign ownership for reviewing alerts, footage, and access events.", "Document device locations, serials, user roles, and maintenance expectations."] },
  "network-closet": { category: "Infrastructure", title: "A network closet field guide", intro: "A healthy closet is easier to support, safer to work in, and ready for the next project.", items: ["Label both ends of every cable and keep labels matched to a simple port map.", "Remove abandoned cabling and keep patching neat enough to trace quickly.", "Check rack power, UPS capacity, cooling, and physical access.", "Document switches, uplinks, VLANs, wireless access points, and camera runs.", "Test cable performance and fiber links after moves, adds, or changes.", "Leave clear space and a growth plan for the next device or service."] },
  "90-day-plan": { category: "Leadership", title: "Your next 90-day technology plan", intro: "Use this framework to turn a long list of technology concerns into an ordered, explainable plan.", items: ["List business-critical systems and the impact if each one fails.", "Separate urgent risk, productivity friction, and longer-term improvement.", "Choose three outcomes that matter most in the next 90 days.", "Assign an owner, rough cost, and target date to each priority.", "Schedule the small maintenance work that prevents larger surprises.", "Set a review date to measure progress and adjust the roadmap."] },
  "intune-business": { category: "Microsoft 365", title: "Why Is Intune Important for Your Business?", intro: "Microsoft Intune helps organizations manage, secure, and support devices wherever people work.", items: ["Enroll company devices so ownership, security, and support status are visible.", "Apply baseline settings for encryption, updates, screen locks, and approved applications.", "Separate business data from personal data on mobile devices.", "Use conditional access so risky or outdated devices cannot reach sensitive resources.", "Standardize onboarding and offboarding with repeatable device policies.", "Review compliance reports regularly and turn exceptions into an action list."] },
  "more-than-helpdesk": { category: "Managed IT", title: "Why a Good IT Firm Is More Than Just a Helpdesk", intro: "A strong IT partner resolves today’s issue while reducing the odds of the next one.", items: ["Look for proactive monitoring and maintenance, not only ticket response.", "Expect an accurate inventory, documentation, and lifecycle plan.", "Make security, backup, identity, and incident readiness part of the conversation.", "Ask how recommendations connect to business goals and budget.", "Set a recurring roadmap meeting to review priorities and progress.", "Choose a partner who can coordinate cloud, network, facilities, and vendors together."] },
  "edr-and-mdr": { category: "Cybersecurity", title: "What Are EDR and MDR?", intro: "EDR records and responds to suspicious activity on devices. MDR adds a team of analysts who watch, investigate, and help contain threats.", items: ["Confirm every supported endpoint reports to the EDR platform.", "Verify detections are reviewed by people, not left as unread alerts.", "Define who investigates, contains, communicates, and restores after an event.", "Test isolation and response workflows before a real incident.", "Review recurring detections for root causes and user coaching opportunities.", "Make sure reporting includes useful summaries for leadership and insurance reviews."] },
  "unique-passwords": { category: "Cybersecurity", title: "How You Can Protect Your Accounts with Unique Passwords", intro: "Unique passwords stop one breached website from becoming a key to every other account.", items: ["Use a different password for every business and personal account.", "Store passwords in a reputable password manager instead of a spreadsheet or browser note.", "Create long, memorable passphrases for the password manager itself.", "Turn on multifactor authentication, especially for email and financial systems.", "Remove shared passwords and assign individual accounts wherever possible.", "Review exposed or reused passwords and change them in priority order."] },
  "passkeys": { category: "Cybersecurity", title: "What Are Passkeys?", intro: "Passkeys let people sign in with a device, fingerprint, face, or PIN instead of typing a password that can be phished.", items: ["Identify the most important accounts where passkeys are supported.", "Enroll passkeys on managed devices and keep a secure recovery method.", "Teach users what a legitimate passkey prompt looks like.", "Keep MFA enabled while passkey adoption grows across the organization.", "Document how to remove a passkey when a device or employee changes.", "Review sign-in logs and recovery options as part of normal account hygiene."] },
  "managed-it-cost-per-user": { category: "Looking for IT", title: "What Does Managed IT Actually Cost Per User Per Month?", intro: "MSP pricing varies by coverage, security, complexity, and outcomes. Use this guide to compare the full value, not just the monthly number.", items: ["Ask exactly which users, devices, locations, and services are covered.", "Separate core support from security, backup, projects, licensing, and onsite work.", "Confirm after-hours coverage, response targets, and escalation expectations.", "Compare contract terms, annual increases, and offboarding fees.", "Estimate the cost of downtime and internal time spent coordinating vendors.", "Choose the proposal that makes scope and accountability easiest to understand."] },
  "break-fix-vs-managed": { category: "Looking for IT", title: "Break-Fix vs. Managed Services: The Real Math", intro: "The hourly rate is only part of the equation. Compare predictable service with downtime, recurring emergencies, and unplanned risk.", items: ["Review the last 12 months of invoices and emergency support time.", "Estimate lost productivity when systems or users are waiting on a fix.", "Add the cost of delayed maintenance, aging equipment, and security gaps.", "Compare that baseline with a managed plan’s recurring investment.", "Include planning, monitoring, documentation, and strategic guidance in the value.", "Revisit the comparison annually as your team and technology change."] },
  "managed-it-contract": { category: "Looking for IT", title: "What's Included in a Managed IT Contract (and What Usually Isn't)", intro: "A clear scope prevents surprises. Know what your monthly agreement covers before you sign.", items: ["Confirm helpdesk channels, hours, users, devices, and response targets.", "Ask whether monitoring, patching, endpoint security, and identity support are included.", "Clarify backup ownership, licensing, hardware, projects, and onsite visits.", "Review exclusions, after-hours rates, minimums, and third-party dependencies.", "Request a sample monthly report and roadmap meeting cadence.", "Make sure termination, data return, and documentation handoff are defined."] },
  "questions-for-an-msp": { category: "Looking for IT", title: "Questions to Ask Before Signing with an MSP", intro: "The right questions reveal how a provider communicates, manages risk, and takes ownership after the sale.", items: ["Who will support us day to day, and how do we reach them?", "How do you measure response, resolution, security, and customer satisfaction?", "What does your onboarding process look like in the first 30, 60, and 90 days?", "How do you handle incidents, vendors, projects, and after-hours emergencies?", "What will you document and review with leadership?", "Can we speak with a client who has a similar size or industry?"] },
  "outgrown-computer-guy": { category: "Looking for IT", title: "Signs You've Outgrown Your \"Computer Guy\"", intro: "Informal support can be a great start. Growth, risk, and compliance may signal that your business needs a more structured IT program.", items: ["Support depends on one person’s memory or availability.", "There is no current inventory, network map, security baseline, or recovery plan.", "Problems repeat because fixes are reactive instead of documented and preventive.", "Leadership lacks a technology roadmap, budget view, or risk summary.", "New hires, remote work, and vendors create more complexity than before.", "A provider can add process and depth without losing the personal relationship."] },
  "switch-msps-without-downtime": { category: "Looking for IT", title: "How to Switch MSPs Without Downtime", intro: "A thoughtful transition protects continuity, access, and trust while a new provider learns your environment.", items: ["Review your agreement, notice period, ownership, and documentation rights.", "Select a new provider before ending the old relationship.", "Build a transition plan for credentials, agents, backups, vendors, and open issues.", "Schedule the handoff around business-critical dates and change windows.", "Validate monitoring, security, backups, and support channels before cutover.", "Keep a shared issue log and executive check-in through the first 30 days."] },
  "what-is-a-vcio": { category: "Looking for IT", title: "What Does a vCIO Do and When Does a Small Business Need One?", intro: "A virtual CIO brings strategic technology leadership without the cost of a full-time executive.", items: ["Connect technology priorities to revenue, operations, risk, and customer commitments.", "Build a roadmap with sequencing, owners, budget ranges, and business outcomes.", "Translate technical risk into decisions leadership can act on.", "Coordinate security, cloud, network, vendors, and lifecycle planning.", "Set a recurring cadence for reporting and adjusting priorities.", "Consider vCIO support when growth or complexity outpaces informal planning."] },
  "co-managed-it": { category: "Looking for IT", title: "Co-Managed IT: How It Works When You Already Have Internal Staff", intro: "Co-managed IT adds capacity and specialized expertise while your internal team keeps the relationships and context it owns best.", items: ["List the responsibilities your internal team wants to keep, share, or delegate.", "Define clear ownership for tickets, projects, security, vendors, and escalation.", "Choose a shared documentation and communication system.", "Use the MSP for coverage, deep expertise, tooling, or strategic capacity gaps.", "Review workload, service levels, and priorities together on a regular cadence.", "Adjust the partnership as hiring, projects, and business needs change."] },
  "msp-vs-internal-it": { category: "Looking for IT", title: "MSP vs. Hiring an Internal IT Person: Cost Comparison", intro: "Compare total coverage and capability, not just salary, when deciding between an MSP and an internal hire.", items: ["Include salary, benefits, recruiting, training, tools, and backup coverage.", "Compare the breadth of security, networking, cloud, and compliance expertise available.", "Account for vacations, sick time, after-hours needs, and single-person dependency.", "Estimate how quickly each option can deliver projects and strategic planning.", "Consider a hybrid model if your team needs both an internal owner and outside depth.", "Recalculate the decision as headcount, locations, and risk change."] },
  "it-onboarding-transition": { category: "Looking for IT", title: "What Happens During an IT Onboarding/Transition?", intro: "A good onboarding turns a new relationship into a documented, secure, and predictable operating rhythm.", items: ["Meet stakeholders and learn the business, priorities, and pain points.", "Discover users, devices, applications, networks, vendors, and critical systems.", "Secure access, deploy monitoring, and verify backups and endpoint protection.", "Document the environment, risks, lifecycle needs, and quick wins.", "Set communication channels, ticket expectations, reporting, and roadmap cadence.", "Review progress at 30, 60, and 90 days and agree on the next priorities."] },
};

const localGuides: Record<string, { category: string; title: string; intro: string; items: string[] }> = {
  "it-support-kokomo": { category: "Local resources", title: "IT Support in Kokomo, Indiana", intro: "A local guide to choosing responsive managed IT, cybersecurity, networking, and technology support in Kokomo.", items: ["List the systems and locations your team depends on every day.", "Confirm your provider can support Microsoft 365, endpoints, networks, and security together.", "Ask how quickly local and remote issues are acknowledged and escalated.", "Review backup, incident response, and lifecycle planning, not just ticket support.", "Look for experience with organizations similar to yours in Howard County.", "Set a roadmap conversation around your next business priorities."] },
  "it-support-tipton": { category: "Local resources", title: "IT Support in Tipton, Indiana", intro: "Practical technology support for Tipton businesses and organizations that need a responsive local partner.", items: ["Document users, devices, locations, and critical applications.", "Verify monitoring, patching, MFA, and endpoint protection are included.", "Ask about onsite response and vendor coordination when needed.", "Confirm backup testing and recovery expectations.", "Review communication and reporting cadence.", "Choose a partner who can scale as your needs change."] },
  "it-support-peru": { category: "Local resources", title: "IT Support in Peru, Indiana", intro: "Managed IT and infrastructure guidance for Peru businesses, nonprofits, and public organizations.", items: ["Identify critical workflows and technology pain points.", "Review network, wireless, cabling, and internet resilience.", "Confirm security awareness, MFA, and incident response practices.", "Ask how documentation and onboarding are handled.", "Compare predictable support with emergency-only costs.", "Create a 90-day improvement plan."] },
  "it-support-logansport": { category: "Local resources", title: "IT Support in Logansport, Indiana", intro: "A practical starting point for finding dependable IT support and security in Logansport.", items: ["Inventory devices, accounts, applications, and vendors.", "Check patching, encryption, backups, and access controls.", "Set clear response targets for urgent and routine issues.", "Ask for a lifecycle and budget roadmap.", "Confirm support for remote users and multiple locations.", "Review results and priorities quarterly."] },
  "it-support-noblesville": { category: "Local resources", title: "IT Support in Noblesville, Indiana", intro: "Scalable managed IT and cybersecurity considerations for growing Noblesville businesses.", items: ["Plan for onboarding, growth, and role-based access.", "Standardize devices, applications, and security policies.", "Review cloud, network, and identity architecture.", "Confirm proactive monitoring and after-hours coverage.", "Ask how projects and vendors are coordinated.", "Tie technology investments to growth goals."] },
  "it-support-westfield": { category: "Local resources", title: "IT Support in Westfield, Indiana", intro: "Reliable technology support for Westfield offices, practices, and organizations.", items: ["Map locations, users, devices, and business-critical systems.", "Confirm reliable Wi-Fi, network segmentation, and backup connectivity.", "Review MFA, endpoint security, and phishing readiness.", "Set ticket, onsite, and escalation expectations.", "Keep documentation current and accessible.", "Review a prioritized technology roadmap."] },
  "it-support-carmel": { category: "Local resources", title: "IT Support in Carmel, Indiana", intro: "Strategic managed IT and security guidance for Carmel businesses that expect more from technology.", items: ["Define business outcomes technology should improve.", "Assess identity, cloud, endpoint, and network controls.", "Ask how reporting translates risk into leadership decisions.", "Confirm project planning, budgeting, and vendor management.", "Test backups and incident response before an emergency.", "Review progress against a shared roadmap."] },
  "it-support-lafayette": { category: "Local resources", title: "IT Support in Lafayette, Indiana", intro: "Connected, secure, and dependable IT support considerations for Lafayette organizations.", items: ["Identify critical systems and connectivity dependencies.", "Review internet, Wi-Fi, cabling, and network resilience.", "Confirm endpoint, email, and identity protections.", "Ask about local coverage and remote response.", "Document vendors, credentials, and recovery steps.", "Prioritize improvements by business impact."] },
  "howard-county-internet": { category: "Local resources", title: "Business Internet Options in Howard County: Who Actually Delivers What", intro: "Availability varies by address. Use this guide to compare business internet providers, service levels, and real-world fit.", items: ["Check service availability at each exact business address.", "Compare upload speeds, static IPs, SLAs, and repair commitments.", "Ask about fiber, cable, fixed wireless, and backup options.", "Confirm installation timelines, contract terms, and price increases.", "Plan failover for phones, cloud applications, and critical operations.", "Have a network professional validate the proposal before signing."] },
  "indiana-breach-notification": { category: "Local resources", title: "Indiana Data Breach Notification Law: What Small Businesses Must Do", intro: "When personal information may be exposed, Indiana businesses should move quickly, preserve facts, and coordinate legal and technical response.", items: ["Activate your incident response contacts and preserve relevant evidence.", "Determine what information and Indiana residents may be affected.", "Engage qualified legal counsel to assess notification obligations and timing.", "Contain compromised accounts, devices, and systems while investigating scope.", "Coordinate required notices and communications with counsel.", "Document decisions, remediation, and lessons learned."] },
  "indiana-tech-grants": { category: "Local resources", title: "Local Resources for Indiana Small Business Tech Grants", intro: "Funding programs change, but a clear project plan makes it easier to identify and apply for technology support.", items: ["Define the business problem, project scope, and measurable outcome.", "Check Indiana, county, city, utility, and economic development resources.", "Confirm eligibility, match requirements, deadlines, and eligible expenses.", "Gather quotes, budgets, cybersecurity plans, and business registration documents.", "Show how the project improves resilience, jobs, productivity, or growth.", "Track award conditions, reporting, and procurement requirements."] },
};
Object.assign(checklists, localGuides);

const articleModifiedDates: Record<string, string> = {
  "physical-security-cybersecurity": "2026-09-01",
  "security-baseline": "2026-09-01",
  "microsoft-365-setup": "2026-09-01",
  "physical-security": "2026-09-01",
  "90-day-plan": "2026-09-01",
  "more-than-helpdesk": "2026-09-01",
};
const localResourceLastModified = "2026-09-22";
const articleSourceDate = (slug: string, guide: { category: string }) => {
  const newArticle = slug === "managed-it-services-law-firms" || slug === "managed-it-small-manufacturers";
  const published = newArticle ? "2026-12-14" : slug === "cyber-insurance-small-business" ? "2026-10-27" : "2026-08-28";
  const modified = newArticle
    ? "2026-12-14"
    : slug === "cyber-insurance-small-business"
      ? "2026-10-27"
      : articleModifiedDates[slug] ?? (guide.category === "Local resources" ? localResourceLastModified : published);
  return { published, modified };
};


const securityTopics: Record<string, string> = {
  "what-is-phishing": "What Is Phishing and How Attacks Actually Reach Your Inbox", "mfa-app-text-key": "MFA Explained: App vs. Text vs. Hardware Key", "first-hour-ransomware": "What to Do in the First Hour of a Ransomware Attack", "cyber-insurance-questionnaires": "Cyber Insurance Questionnaires: What the Questions Really Mean", "cyber-insurance-small-business": "Cyber Insurance for Small Businesses: What It Covers and How to Prepare", "password-managers-small-teams": "Password Managers for Small Teams", "why-antivirus-isnt-enough": "Why Antivirus Alone Isn't Enough Anymore", "business-email-compromise": "Business Email Compromise: How Wire Fraud Happens", "security-awareness-training": "Employee Security Awareness Training: What Actually Reduces Incidents", "dark-web-monitoring": "Dark Web Monitoring: What It Can and Can't Tell You", "backed-up-or-synced": "Is Your Data Backed Up or Just Synced?", "three-two-one-backup": "The 3-2-1 Backup Rule", "test-backup-restore": "How to Test a Backup Restore",
};
const securityIntroductions: Record<string, string> = {
  "what-is-phishing": "Learn how phishing messages, fake sign-in pages, and impersonation trick people—and how to verify and report a suspicious request.",
  "mfa-app-text-key": "Compare text codes, authenticator apps, push approvals, and security keys by usability, recovery, and phishing resistance.",
  "first-hour-ransomware": "A first-response sequence for containing suspected ransomware, preserving evidence, and involving the right responders.",
  "cyber-insurance-questionnaires": "Translate insurer control questions into evidence you can verify, document, and discuss with your broker.",
  "cyber-insurance-small-business": "Understand common cyber policy coverage, insurer requirements, and practical preparation for renewal.",
  "password-managers-small-teams": "Plan team vaults, access controls, MFA, recovery ownership, and credential offboarding.",
  "why-antivirus-isnt-enough": "See what antivirus can catch, where threats get around it, and which other safeguards reduce risk.",
  "business-email-compromise": "Learn how payment and vendor impersonation fraud works and how to verify sensitive requests.",
  "security-awareness-training": "Build role-specific security habits and reporting practices that help prevent incidents.",
  "dark-web-monitoring": "Understand what an exposure alert can tell you, what it cannot prove, and how to respond.",
  "backed-up-or-synced": "Compare file synchronization with independent backup and test which recovery points are available.",
  "three-two-one-backup": "Learn the 3-2-1 rule: three copies of important data, two storage types, and one copy kept offsite.",
  "test-backup-restore": "A practical process for checking restored data, recovery time, permissions, and response ownership.",
};
Object.assign(checklists, Object.fromEntries(Object.entries(securityTopics).map(([slug, title]) => [slug, { category: "Security", title, intro: securityIntroductions[slug] ?? title, items: ["Identify the people, accounts, devices, and systems involved.", "Confirm the right safeguards are enabled and monitored.", "Define what users should do when something looks suspicious.", "Document ownership, escalation, and recovery steps.", "Test the process before a real incident or urgent decision.", "Review what happened and turn lessons into the next improvement."] }])));

checklists["cyber-insurance-small-business"] = {
  category: "Security",
  title: "Cyber Insurance for Small Businesses: What It Covers and How to Prepare",
  intro: "Understand common cyber insurance coverage, the application process, and practical steps to align your security program before renewal.",
  items: [
    "Ask your licensed broker for the current application, full policy form, declarations, and endorsements.",
    "List the systems, information, vendors, and workflows your business depends on most.",
    "Verify the actual coverage of MFA, endpoint protection, patching, and administrative access controls.",
    "Confirm backup scope, protected access, and the date and result of your latest restore test.",
    "Gather accurate evidence for every application answer and document any exceptions.",
    "Identify who contacts your insurer, broker, IT provider, legal counsel, and leadership after an incident.",
    "Review limits, sublimits, retentions, waiting periods, exclusions, and reporting requirements with your broker.",
  ],
};

export function generateStaticParams() { return Object.keys(checklists).map((slug) => ({ slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = checklists[params.slug];
  const title = params.slug === "managed-it-services-law-firms"
    ? "Managed IT for Small Law Offices"
    : params.slug === "managed-it-small-manufacturers"
      ? "Managed IT for Small Manufacturers"
      : guide ? guide.title : "Mission Knowledge Hub";
  return withSeoMetadata({
    title: guide ? `${title} | Mission` : title,
    description: guide?.intro ?? "Technology and cybersecurity resources for Indiana businesses.",
  }, `/resources/${params.slug}`);
}

const resourceTopics = [
  {
    slugs: ["managed-it-cost-per-user", "managed-it-contract", "break-fix-vs-managed", "msp-vs-internal-it", "questions-for-an-msp"],
    service: { href: "/managed-it", label: "Managed IT services" },
  },
  {
    slugs: ["switch-msps-without-downtime", "it-onboarding-transition", "co-managed-it", "it-provider-response-and-resolution-time"],
    service: { href: "/managed-it", label: "Managed IT services" },
  },
  {
    slugs: ["more-than-helpdesk", "proactive-it", "outgrown-computer-guy", "90-day-plan", "what-is-a-vcio", "indiana-tech-grants"],
    service: { href: "/vcio", label: "Virtual CIO and technology planning" },
  },
  {
    slugs: ["managed-it-small-manufacturers", "managed-it-services-law-firms"],
    service: { href: "/managed-it", label: "Managed IT services" },
  },
  {
    slugs: ["physical-security", "physical-security-cybersecurity", "network-closet", "howard-county-internet"],
    service: { href: "/structured-cabling-security", label: "Structured cabling and physical security" },
  },
  {
    slugs: ["business-email-compromise", "what-is-phishing", "security-awareness-training", "dark-web-monitoring"],
    service: { href: "/cybersecurity", label: "Business cybersecurity services" },
  },
  {
    slugs: ["mfa-app-text-key", "unique-passwords", "passkeys", "password-managers-small-teams"],
    service: { href: "/cybersecurity", label: "Business cybersecurity services" },
  },
  {
    slugs: ["first-hour-ransomware", "indiana-breach-notification", "edr-and-mdr", "why-antivirus-isnt-enough"],
    service: { href: "/cybersecurity", label: "Business cybersecurity services" },
  },
  {
    slugs: ["cyber-insurance-questionnaires", "cyber-insurance-small-business", "security-baseline"],
    service: { href: "/cyber-insurance-readiness-checklist", label: "Cyber insurance readiness checklist" },
  },
  {
    slugs: ["backed-up-or-synced", "three-two-one-backup", "test-backup-restore", "microsoft-365-setup", "intune-business"],
    service: { href: "/kokomo-microsoft-365", label: "Microsoft 365 support in Kokomo" },
  },
  {
    slugs: ["it-support-carmel", "it-support-westfield", "it-support-noblesville"],
    service: { href: "/managed-it-central-indiana", label: "Managed IT services in Central Indiana" },
  },
  {
    slugs: ["it-support-peru", "it-support-logansport", "it-support-tipton", "it-support-lafayette"],
    service: { href: "/managed-it-central-indiana", label: "Managed IT services in Central Indiana" },
  },
];

const cameraGuideSlugs = ["physical-security", "physical-security-cybersecurity"];

export default function ChecklistPage({ params }: { params: { slug: string } }) {
  const guide = checklists[params.slug];
  if (!guide) notFound();
  const topic = resourceTopics.find(({ slugs }) => slugs.includes(params.slug));
  return (
    <main>
      <SiteHeader />
      <ArticleJsonLd title={guide.title} slug={params.slug} {...articleSourceDate(params.slug, guide)} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Knowledge Hub", path: "/resources" }, { name: guide.title, path: `/resources/${params.slug}` }]} />
      <section className="hero-motion bg-mission-ink py-20 text-white lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-mission-gold"><ArrowLeftIcon className="h-4 w-4" /> Back to Knowledge Hub</Link>
          <p className="mt-10 text-sm font-extrabold uppercase tracking-[0.18em] text-mission-gold">{guide.category} guide</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">{guide.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-300">{guide.intro}</p>
        </div>
      </section>
      <section className="bg-mission-mist py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">{params.slug === "managed-it-services-law-firms" ? <LawOfficeManagedITArticle /> : params.slug === "managed-it-small-manufacturers" ? <ManufacturingManagedITArticle /> : <KnowledgeArticle slug={params.slug} guide={guide} />}{params.slug === "it-support-peru" && <aside className="mt-10 border-t border-slate-200 pt-6"><h2 className="text-xl font-medium text-mission-navy">Need IT support for your Peru business?</h2><p className="mt-3 leading-7 text-slate-600">Explore Mission’s managed IT, cybersecurity and onsite services for Peru and Miami County.</p><Link href="/peru-in" className="mt-4 inline-block font-medium text-mission-navy underline underline-offset-4">View IT services in Peru, Indiana</Link></aside>}
          {topic && (
            <aside className="mt-10 grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold text-mission-ink">Related guides</h2>
                <ul className="mt-3 space-y-2">
                  {topic.slugs.filter((slug) => slug !== params.slug).map((slug) => (
                    <li key={slug}><Link href={`/resources/${slug}`} className="font-semibold text-mission-navy underline underline-offset-4">{checklists[slug].title}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-mission-ink">Services and tools</h2>
                <ul className="mt-3 space-y-2">
                  <li><Link href={topic.service.href} className="font-semibold text-mission-navy underline underline-offset-4">{topic.service.label}</Link></li>
                  {cameraGuideSlugs.includes(params.slug) && (
                    <li><Link href="/security-camera-systems" className="font-semibold text-mission-navy underline underline-offset-4">Commercial security camera installation</Link></li>
                  )}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}


