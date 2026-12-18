"use client";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CloudIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  SparklesIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { itProviderFaqs } from "@/lib/itProviderFaqs";

const guides = [
  { slug: "physical-security-cybersecurity", icon: LockClosedIcon, tag: "Cybersecurity", title: "Why Physical Security Is Part of Cybersecurity", text: "How doors, cameras, devices, and the people who use them form one connected security layer.", time: "7 min read", tone: "bg-mission-navy" },
  { slug: "security-baseline", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "The Practical Security Baseline", text: "A plain-language starting point for identity, email, endpoints, backups, and the habits that reduce risk every day.", time: "8 min read", tone: "bg-mission-navy" },
  { slug: "microsoft-365-setup", icon: CloudIcon, tag: "Microsoft 365", title: "A calmer Microsoft 365 setup", text: "The decisions that make Teams, SharePoint, OneDrive, and Entra ID easier for your people to use securely.", time: "7 min read", tone: "bg-mission-gold" },
  { slug: "proactive-it", icon: WrenchScrewdriverIcon, tag: "Managed IT", title: "What proactive IT actually looks like", text: "See what should happen between helpdesk tickets: maintenance, lifecycle planning, documentation, and a roadmap.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "physical-security", icon: LockClosedIcon, tag: "Physical security", title: "Cameras and access control, connected", text: "How modern camera, door, network, and user systems work together across a facility.", time: "9 min read", tone: "bg-mission-navy" },
  { slug: "network-closet", icon: BookOpenIcon, tag: "Infrastructure", title: "A network closet field guide", text: "The signs of a healthy closet: labeling, power, cooling, switching, cabling, and documentation.", time: "5 min read", tone: "bg-mission-gold" },
  { slug: "90-day-plan", icon: CheckCircleIcon, tag: "Leadership", title: "Your next 90-day technology plan", text: "A simple way to prioritize urgent fixes, meaningful improvements, and the investments that can wait.", time: "10 min read", tone: "bg-mission-ink" },
  { slug: "intune-business", icon: CloudIcon, tag: "Microsoft 365", title: "Why Is Intune Important for Your Business?", text: "How modern device management helps secure laptops, standardize settings, and support a growing team.", time: "7 min read", tone: "bg-mission-navy" },
  { slug: "more-than-helpdesk", icon: WrenchScrewdriverIcon, tag: "Managed IT", title: "Why a Good IT Firm Is More Than Just a Helpdesk", text: "The planning, prevention, security, and strategy that should happen before the next ticket arrives.", time: "6 min read", tone: "bg-mission-gold" },
  { slug: "edr-and-mdr", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "What Are EDR and MDR?", text: "A clear explanation of endpoint detection, response, monitoring, and where these layers fit in a security program.", time: "8 min read", tone: "bg-mission-ink" },
  { slug: "unique-passwords", icon: LockClosedIcon, tag: "Cybersecurity", title: "How You Can Protect Your Accounts with Unique Passwords", text: "Why password reuse is risky and how a password manager and multifactor authentication change the equation.", time: "5 min read", tone: "bg-mission-navy" },
  { slug: "passkeys", icon: CheckCircleIcon, tag: "Cybersecurity", title: "What Are Passkeys?", text: "A practical introduction to phishing-resistant sign-ins and what passkeys mean for your team.", time: "5 min read", tone: "bg-mission-gold" },
  { slug: "what-is-phishing", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "What Is Phishing and How Attacks Actually Reach Your Inbox", text: "How email, texts, calls, and fake sign-in pages trick employees—and what to do when a message looks suspicious.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "mfa-app-text-key", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "MFA Explained: App vs. Text vs. Hardware Key", text: "Compare SMS codes, authenticator apps, push prompts, and security keys by phishing resistance and ease of use.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "first-hour-ransomware", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "What to Do in the First Hour of a Ransomware Attack", text: "A first-response sequence for isolating affected systems, protecting evidence, contacting responders, and keeping backups safe.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "cyber-insurance-questionnaires", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Cyber Insurance Questionnaires: What the Questions Really Mean", text: "How to interpret insurer control questions, gather evidence, document exceptions, and coordinate technical answers with your broker.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "cyber-insurance-small-business", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Cyber Insurance for Small Businesses: What It Covers and How to Prepare", text: "Understand common coverage, insurer requirements, and practical steps to align your security program before renewal.", time: "9 min read", tone: "bg-mission-navy" },
  { slug: "password-managers-small-teams", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Password Managers for Small Teams", text: "Plan a secure team vault with MFA, shared credentials, recovery ownership, and employee offboarding.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "why-antivirus-isnt-enough", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Why Antivirus Alone Isn't Enough Anymore", text: "Understand what endpoint antivirus catches, where attacks bypass it, and the other layers small businesses need.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "business-email-compromise", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Business Email Compromise: How Wire Fraud Happens", text: "How attackers impersonate executives or take over vendor mailboxes to redirect payments—and how to verify requests.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "security-awareness-training", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Employee Security Awareness Training: What Actually Reduces Incidents", text: "Build role-specific training and reporting habits that help employees act safely without relying on click-rate scores alone.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "dark-web-monitoring", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Dark Web Monitoring: What It Can and Can't Tell You", text: "What breach alerts can reveal, what they cannot prove, and how to respond to exposed account credentials.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "backed-up-or-synced", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "Is Your Data Backed Up or Just Synced?", text: "Learn why file sync can replicate deletion or ransomware damage and how an independent backup supports recovery.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "three-two-one-backup", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "The 3-2-1 Backup Rule", text: "Understand three copies, two storage types, one offsite copy, and how to test whether recovery actually works.", time: "6 min read", tone: "bg-mission-ink" },
  { slug: "test-backup-restore", icon: ShieldCheckIcon, tag: "Cybersecurity", title: "How to Test a Backup Restore", text: "A safe restore-testing process that checks recovery points, data integrity, recovery time, and response ownership.", time: "6 min read", tone: "bg-mission-ink" },
];

const lookingForItGuides = [
  { slug: "managed-it-small-manufacturers", title: "How to Choose Managed IT Services for Small Manufacturers", text: "Compare support, software updates, service scope, and technology planning around the realities of production.", time: "9 min read" },
  { slug: "managed-it-services-law-firms", title: "Best Managed IT for Small Law Offices Compared", text: "Compare support models by security, response, data protection, cloud support, and the responsibilities included in the agreement.", time: "8 min read" },
  { slug: "it-provider-response-and-resolution-time", title: "How Quickly Should Your IT Provider Respond and Resolve Problems?", text: "Understand response versus resolution time, service objectives, and the questions to ask a provider.", time: "6 min read" },
  { slug: "managed-it-cost-per-user", title: "What Does Managed IT Actually Cost Per User Per Month?", text: "Understand the factors behind MSP pricing and how to compare proposals fairly.", time: "7 min read" },
  { slug: "break-fix-vs-managed", title: "Break-Fix vs. Managed Services: The Real Math", text: "See the full cost of reactive support, downtime, risk, and predictable service.", time: "6 min read" },
  { slug: "managed-it-contract", title: "What's Included in a Managed IT Contract?", text: "A plain-language look at what is commonly included, and what usually is not.", time: "8 min read" },
  { slug: "questions-for-an-msp", title: "Questions to Ask Before Signing with an MSP", text: "Use this practical list to evaluate communication, security, coverage, and accountability.", time: "6 min read" },
  { slug: "outgrown-computer-guy", title: "Signs You've Outgrown Your \"Computer Guy\"", text: "Recognize when informal support no longer matches your risk, growth, or compliance needs.", time: "5 min read" },
  { slug: "switch-msps-without-downtime", title: "How to Switch MSPs Without Downtime", text: "A transition plan for changing providers while keeping people productive and protected.", time: "7 min read" },
  { slug: "what-is-a-vcio", title: "What Does a vCIO Do, and When Do You Need One?", text: "Learn how strategic technology leadership can help a small business plan with confidence.", time: "6 min read" },
  { slug: "co-managed-it", title: "Co-Managed IT: How It Works with Internal Staff", text: "Explore a flexible model that adds capacity and specialized expertise to your existing team.", time: "6 min read" },
  { slug: "msp-vs-internal-it", title: "MSP vs. Hiring an Internal IT Person: Cost Comparison", text: "Compare total cost, coverage, depth, and scalability, not just salary.", time: "8 min read" },
  { slug: "it-onboarding-transition", title: "What Happens During an IT Onboarding/Transition?", text: "See the milestones a thoughtful provider should complete in the first 30–90 days.", time: "7 min read" },
];

const localGuides = [

  ["it-support-tipton", "IT Support in Tipton, Indiana", "Technology support and security for Tipton organizations that need a responsive local partner."],
  ["it-support-peru", "IT Support in Peru, Indiana", "Managed IT and infrastructure support for Peru businesses, nonprofits, and public organizations."],
  ["it-support-logansport", "IT Support in Logansport, Indiana", "Practical IT support, security, and modernization for Logansport teams."],
  ["it-support-noblesville", "IT Support in Noblesville, Indiana", "Scalable managed IT and cybersecurity for growing Noblesville businesses."],
  ["it-support-westfield", "IT Support in Westfield, Indiana", "Reliable technology support for Westfield offices, practices, and organizations."],
  ["it-support-carmel", "IT Support in Carmel, Indiana", "Strategic managed IT and security for Carmel businesses that expect more from technology."],
  ["it-support-lafayette", "IT Support in Lafayette, Indiana", "Connected, secure, and dependable IT support for Lafayette organizations."],
  ["howard-county-internet", "Business Internet Options in Howard County", "A practical guide to comparing availability, service levels, and business internet providers."],
  ["indiana-breach-notification", "Indiana Data Breach Notification Law", "What small businesses should know when personal information may have been exposed."],
  ["indiana-tech-grants", "Local Resources for Indiana Small Business Tech Grants", "Where to look for programs that can help fund modernization, security, and digital growth."],
];

const securityGuides = [
  ["what-is-phishing", "What Is Phishing and How Attacks Actually Reach Your Inbox"], ["mfa-app-text-key", "MFA Explained: App vs. Text vs. Hardware Key"], ["first-hour-ransomware", "What to Do in the First Hour of a Ransomware Attack"], ["cyber-insurance-questionnaires", "Cyber Insurance Questionnaires: What the Questions Really Mean"], ["password-managers-small-teams", "Password Managers for Small Teams"], ["why-antivirus-isnt-enough", "Why Antivirus Alone Isn't Enough Anymore"], ["business-email-compromise", "Business Email Compromise: How Wire Fraud Happens"], ["security-awareness-training", "Employee Security Awareness Training: What Actually Reduces Incidents"], ["dark-web-monitoring", "Dark Web Monitoring: What It Can and Can't Tell You"], ["backed-up-or-synced", "Is Your Data Backed Up or Just Synced?"], ["three-two-one-backup", "The 3-2-1 Backup Rule"], ["test-backup-restore", "How to Test a Backup Restore"],
];

const topics = [["All guides", "#guide-library"], ["Security", "#guide-library"], ["Microsoft 365", "#guide-library"], ["Managed IT", "#guide-library"], ["Infrastructure", "#guide-library"], ["Leadership", "#guide-library"]];

export default function ResourcesPage() {
  const [activeTopic, setActiveTopic] = useState("All guides");
  const [query, setQuery] = useState("");
  const [showAllGuides, setShowAllGuides] = useState(false);
  const [showAllLocalGuides, setShowAllLocalGuides] = useState(false);
  const [showAllProviderGuides, setShowAllProviderGuides] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const filteredGuides = useMemo(() => guides.filter((guide) => {
    const topicMatch = activeTopic === "All guides" || guide.tag === activeTopic || (activeTopic === "Security" && guide.tag === "Cybersecurity");
    return topicMatch && (guide.title + " " + guide.text + " " + guide.tag).toLowerCase().includes(query.toLowerCase());
  }), [activeTopic, query]);
  const visibleGuides = showAllGuides ? filteredGuides : filteredGuides.slice(0, 6);
  const visibleLocalGuides = showAllLocalGuides ? localGuides : localGuides.slice(0, 3);
  const visibleProviderGuides = showAllProviderGuides ? lookingForItGuides : lookingForItGuides.slice(0, 3);
  const visibleFaqs = showAllFaqs ? itProviderFaqs : itProviderFaqs.slice(0, 4);
  return (
    <main>
      <SiteHeader />
      <section className="hero-motion relative overflow-hidden bg-mission-ink text-white">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-mission-gold/20 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-mission-navy/70 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-none items-center gap-10 px-6 py-14 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-14 lg:px-12 lg:py-20 2xl:gap-20 2xl:px-16">
          <div className="max-w-6xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-slate-100"><SparklesIcon aria-hidden="true" className="h-4 w-4 text-mission-gold" /> Mission Knowledge Hub</div>
            <h1 className="mt-6 max-w-5xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl 2xl:text-7xl">A little light for the next technology decision.</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">Practical answers for the technology questions on your desk today.</p>
          </div>
          <div className="w-full border-l-2 border-mission-gold/70 py-1 pl-6 sm:pl-8 lg:ml-auto lg:max-w-2xl lg:border-l-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-mission-gold">Find a useful answer</p>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">What are you working through?</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-300">Search practical guidance on business IT, cybersecurity, and technology decisions.</p>
            <form onSubmit={(event) => { event.preventDefault(); document.getElementById("guide-library")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-6 flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-3 text-base font-semibold text-slate-600 shadow-lg focus-within:ring-4 focus-within:ring-mission-gold/30">
              <MagnifyingGlassIcon aria-hidden="true" className="ml-1 h-6 w-6 shrink-0 text-mission-navy" />
              <label className="sr-only" htmlFor="resource-search">Search the guide library</label>
              <input id="resource-search" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setShowAllGuides(false); }} placeholder="Search the guide library" className="min-w-0 flex-1 bg-transparent text-mission-ink outline-none placeholder:text-slate-400" />
              <button type="submit" className="rounded-xl bg-mission-navy px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-mission-ink">Search</button>
            </form>
          </div>
        </div>
      </section>

      <section id="guides" className="bg-mission-mist py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-none px-6 sm:px-8 lg:px-12 2xl:px-16">
          <section id="ai-for-business" aria-labelledby="ai-for-business-title" className="relative mb-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative isolate overflow-hidden bg-mission-ink p-7 text-white sm:p-10 lg:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 h-80 w-80 rounded-full bg-mission-gold/25 blur-3xl" />
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-mission-gold"><SparklesIcon aria-hidden="true" className="h-4 w-4" /> AI for business</p>
                <h2 id="ai-for-business-title" className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">Getting started with AI for your business</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">A practical toolkit to help you choose a useful first application, protect business information, and build on the results as your team gains experience.</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link href="/resources/getting-started-ai-for-business" className="inline-flex items-center gap-2 rounded-xl bg-mission-gold px-6 py-3.5 font-extrabold text-mission-ink transition hover:-translate-y-0.5 hover:brightness-105">Explore the AI toolkit <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link>
                  <span className="text-sm font-bold text-slate-300">Start small. Learn. Then expand.</span>
                </div>
                <p className="mt-7 border-t border-white/15 pt-5 text-sm text-slate-300">Preparing for cyber insurance renewal? <Link href="/cyber-insurance-readiness-checklist" className="font-extrabold text-mission-gold underline decoration-mission-gold/50 underline-offset-4 hover:text-white">Open the checklist <ArrowRightIcon aria-hidden="true" className="inline h-3.5 w-3.5" /></Link></p>
              </div>
              <div className="flex flex-col justify-center gap-4 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-mission-navy">A simple path forward</p>
                {[
                  ["01", "Choose one useful task", "Find a repeatable workflow where a small pilot could help."],
                  ["02", "Set clear boundaries", "Decide what information is appropriate and who reviews the result."],
                  ["03", "Build on what works", "Measure results before connecting tools or automating more work."],
                ].map(([number, title, text]) => <div key={number} className="flex gap-4 border-t border-slate-300 py-4 first:border-t-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mission-navy text-sm font-black text-mission-gold">{number}</span>
                  <div><h3 className="font-black text-mission-ink">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div>
                </div>)}
              </div>
            </div>
          </section>

          <nav aria-label="Jump to a resource section" className="mb-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-slate-200 pb-6 text-sm font-bold">
            <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Jump to</span>
            <a href="#guide-library" className="text-mission-navy underline-offset-4 hover:text-mission-gold hover:underline">Guides</a>
            <a href="#provider-guides" className="text-mission-navy underline-offset-4 hover:text-mission-gold hover:underline">IT decisions</a>
            <a href="#local-guides" className="text-mission-navy underline-offset-4 hover:text-mission-gold hover:underline">Indiana resources</a>
            <a href="#provider-faqs" className="text-mission-navy underline-offset-4 hover:text-mission-gold hover:underline">FAQs</a>
          </nav>

          <section aria-labelledby="guide-library-title" className="scroll-mt-24">
            <div id="guide-library" className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-navy">Browse the library</p><h2 id="guide-library-title" className="mt-3 text-3xl font-black tracking-tight text-mission-ink sm:text-4xl">Guides for your next decision</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Choose a topic to see a short list. Open the full collection when you need it.</p></div>
            </div>
            <div className="mt-6 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">{topics.map(([topic]) => <button type="button" key={topic} aria-pressed={activeTopic === topic} onClick={() => { setActiveTopic(topic); setShowAllGuides(false); }} className={activeTopic === topic ? "rounded-full bg-mission-navy px-4 py-2 text-sm font-bold text-white" : "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-mission-gold"}>{topic}</button>)}</div>
              <p aria-live="polite" className="shrink-0 text-sm font-bold text-slate-500">{filteredGuides.length} {filteredGuides.length === 1 ? "guide" : "guides"}</p>
            </div>
            <div className="mt-7 grid gap-x-10 lg:grid-cols-2">{visibleGuides.map(({ slug, icon: Icon, tag, title, text, time }, index) => <article key={title} className="group border-t border-slate-300 py-6 transition-colors hover:border-mission-gold sm:py-7">
              <div className="flex gap-5">
                <span aria-hidden="true" className="pt-0.5 text-2xl font-black tabular-nums text-mission-gold">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-mission-navy"><Icon aria-hidden="true" className="h-4 w-4" />{tag}</span><span className="text-xs font-semibold text-slate-500">{time}</span></div>
                  <h3 className="mt-3 text-xl font-black leading-snug tracking-tight text-mission-ink"><Link href={"/resources/" + slug} className="transition-colors hover:text-mission-navy">{title}</Link></h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  <Link href={"/resources/" + slug} className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-mission-navy group-hover:text-mission-gold">Read guide <ArrowRightIcon aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                </div>
              </div>
            </article>)}{filteredGuides.length === 0 && <p className="col-span-full border-t border-slate-300 py-8 text-center font-bold text-slate-600">No guides match that search. Try a different topic or phrase.</p>}</div>
            {filteredGuides.length > 6 && <div className="mt-7 text-center"><button type="button" onClick={() => setShowAllGuides(!showAllGuides)} className="rounded-xl border border-mission-navy/20 bg-white px-5 py-3 text-sm font-extrabold text-mission-navy transition hover:border-mission-gold hover:bg-mission-navy hover:text-white">{showAllGuides ? "Show fewer guides" : "Browse all " + filteredGuides.length + " guides"}</button></div>}
          </section>

          <section id="provider-guides" aria-labelledby="provider-guides-title" className="mt-16 scroll-mt-24 border-t border-slate-200 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-navy">Considering IT support?</p><h2 id="provider-guides-title" className="mt-2 text-3xl font-black tracking-tight text-mission-ink sm:text-4xl">Make a confident IT decision</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">A few practical guides for evaluating support, cost, and provider fit.</p></div><span className="text-sm font-bold text-slate-500">{lookingForItGuides.length} guides</span></div>
            <div className="mt-6 grid gap-x-10 md:grid-cols-2">{visibleProviderGuides.map(({ slug, title, text, time }, index) => <article key={slug} className="border-t border-slate-300 py-5 transition-colors hover:border-mission-gold"><div className="flex items-center gap-3"><span aria-hidden="true" className="text-sm font-black tabular-nums text-mission-gold">{String(index + 1).padStart(2, "0")}</span><span className="text-xs font-black uppercase tracking-[0.14em] text-mission-navy">IT decision</span><span className="text-xs font-semibold text-slate-500">{time}</span></div><h3 className="mt-2 text-lg font-black leading-snug tracking-tight text-mission-ink"><Link href={"/resources/" + slug} className="hover:text-mission-navy">{title}</Link></h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p><Link href={"/resources/" + slug} className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-mission-navy hover:text-mission-gold">Read guide <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link></article>)}</div>
            {lookingForItGuides.length > 3 && <div className="mt-5"><button type="button" onClick={() => setShowAllProviderGuides(!showAllProviderGuides)} className="text-sm font-extrabold text-mission-navy underline decoration-mission-gold underline-offset-4 hover:text-mission-gold">{showAllProviderGuides ? "Show fewer IT decision guides" : "See all " + lookingForItGuides.length + " IT decision guides"}</button></div>}
          </section>

          <section id="local-guides" aria-labelledby="local-guides-title" className="mt-16 scroll-mt-24 border-t border-slate-200 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-navy">Local resources</p><h2 id="local-guides-title" className="mt-2 text-3xl font-black tracking-tight text-mission-ink sm:text-4xl">Indiana business guidance</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Local information and practical resources for Indiana organizations.</p></div><span className="text-sm font-bold text-slate-500">{localGuides.length} resources</span></div>
            <div className="mt-6 grid gap-x-10 md:grid-cols-2">{visibleLocalGuides.map(([slug, title, text], index) => <article key={slug} className="border-t border-slate-300 py-5 transition-colors hover:border-mission-gold"><div className="flex items-center gap-3"><span aria-hidden="true" className="text-sm font-black tabular-nums text-mission-gold">{String(index + 1).padStart(2, "0")}</span><span className="text-xs font-black uppercase tracking-[0.14em] text-mission-navy">Indiana resource</span></div><h3 className="mt-2 text-lg font-black leading-snug tracking-tight text-mission-ink"><Link href={"/resources/" + slug} className="hover:text-mission-navy">{title}</Link></h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p><Link href={"/resources/" + slug} className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-mission-navy hover:text-mission-gold">Read guide <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link></article>)}</div>
            {localGuides.length > 3 && <div className="mt-5"><button type="button" onClick={() => setShowAllLocalGuides(!showAllLocalGuides)} className="text-sm font-extrabold text-mission-navy underline decoration-mission-gold underline-offset-4 hover:text-mission-gold">{showAllLocalGuides ? "Show fewer local resources" : "See all " + localGuides.length + " Indiana resources"}</button></div>}
          </section>
        </div>
      </section>

      <section id="provider-faqs" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-none px-6 sm:px-8 lg:px-12 2xl:px-16">
          <div className="max-w-4xl"><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-navy">Straight answers</p><h2 className="mt-2 text-3xl font-black tracking-tight text-mission-ink sm:text-4xl">Common questions about IT providers</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Open a question for a concise answer.</p></div>
          <div className="mt-7 max-w-5xl divide-y divide-slate-200 border-y border-slate-200">
            {visibleFaqs.map(({ question, answer }) => <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-extrabold text-mission-ink marker:content-none">
                <span>{question}</span><span aria-hidden="true" className="shrink-0 text-2xl font-medium text-mission-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-4xl pr-12 leading-7 text-slate-600">{answer}</p>
            </details>)}
          </div>
          {itProviderFaqs.length > 4 && <button type="button" onClick={() => setShowAllFaqs(!showAllFaqs)} className="mt-5 text-sm font-extrabold text-mission-navy underline decoration-mission-gold underline-offset-4 hover:text-mission-gold">{showAllFaqs ? "Show fewer questions" : "See all " + itProviderFaqs.length + " questions"}</button>}
          <p className="mt-6 text-sm leading-6 text-slate-600">Explore <Link href="/managed-it" className="font-bold text-mission-navy underline decoration-mission-gold underline-offset-4">managed IT services</Link> and <Link href="/cybersecurity" className="font-bold text-mission-navy underline decoration-mission-gold underline-offset-4">cybersecurity</Link> from Mission.</p>
        </div>
      </section>

      <section className="bg-mission-ink px-6 py-10 text-white sm:px-8 lg:px-12 2xl:px-16">
        <div className="mx-auto flex w-full max-w-none flex-wrap items-center justify-between gap-5">
          <div><p className="text-sm font-extrabold uppercase tracking-[0.16em] text-mission-gold">Need a hand?</p><h2 className="mt-2 text-2xl font-black">Tell Mission what’s on your plate.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">We’ll help you find a clear next step.</p></div>
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-xl bg-mission-gold px-5 py-3 font-extrabold text-mission-ink transition hover:brightness-105">Talk with Mission <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}