import { BUSINESS_ID, withSeoMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqPageJsonLd } from "@/components/StructuredData";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportStats } from "@/components/SupportStats";
import { KokomoRescueFeature } from "@/components/KokomoRescueFeature";

const title = "Business IT Support in Kokomo, IN | Mission Technology Solutions";
const description = "Local IT support in Kokomo for financial, manufacturing, medical, nonprofit, and legal teams. Managed IT, Huntress security, Microsoft 365, and onsite help.";
export const metadata: Metadata = withSeoMetadata({
  title,
  description,
  openGraph: { title, description, type: "website", images: [{ url: "/photos/kokomo-downtown.jpg", width: 1200, height: 800, alt: "Downtown Kokomo, Indiana" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/photos/kokomo-downtown.jpg"] },
}, "/kokomo-in");

const services = [
  { title: "Managed IT & helpdesk", text: "Give employees a clear place to turn for account, device, email, application, and connectivity issues. Add proactive monitoring, maintenance, Microsoft 365 administration, device lifecycle planning, and coordinated onsite help.", href: "/managed-it" },
  { title: "Cybersecurity & recovery", text: "Protect devices and identities with Huntress managed detection and response (MDR) and identity threat detection and response (ITDR). Bring account security and recovery planning into the same conversation.", href: "/kokomo-cybersecurity" },
  { title: "Microsoft 365 & cloud", text: "Make email, Teams, SharePoint, OneDrive, identity, and device management easier to use and administer.", href: "/kokomo-microsoft-365" },
  { title: "Business networks & Wi-Fi", text: "Address weak wireless, network bottlenecks, and connected equipment across your office, shop floor, or facility.", href: "/kokomo-networking" },
  { title: "Mission Connect business phones", text: "Plan VoIP calling, number porting, call routing, and mobile options with a team that can coordinate phone systems with your broader IT environment.", href: "/kokomo-business-phone-systems" },
  { title: "Cameras & access control", text: "Plan connected security systems around entrances, staff workflows, network capacity, and the needs of your building.", href: "/kokomo-security-installation" },
  { title: "Structured cabling", text: "Coordinate cable runs, network closets, testing, labeling, and documentation for new work and existing facilities.", href: "/kokomo-structured-cabling" },
  { title: "Consulting & technology planning", text: "Connect technology decisions to your budget, staff, and business goals through consulting, practical roadmaps, and virtual CIO guidance.", href: "/vcio" },
];

const faqs = [
  { question: "What IT services does Mission provide in Kokomo?", answer: "Mission provides managed IT, helpdesk support, Microsoft 365 support, consulting, and cybersecurity, including Huntress managed detection and response (MDR) and identity threat detection and response (ITDR). We also support business networks, Wi-Fi, structured cabling, cameras, access control, and communications. Your agreement defines the services included for your organization." },
  { question: "How quickly can Mission provide remote and onsite IT support?", answer: "Our remote support service-level objective (SLO) is resolution in less than one hour. For onsite support, our response target is less than one day after a ticket is escalated, with same-day onsite support for emergencies. These are service objectives, with coverage and responsibilities defined in your agreement." },
  { question: "Do you offer after-hours IT support?", answer: "Yes. Mission offers support during normal business hours and after-hours support. We discuss the coverage your organization needs when we meet and define it in your agreement." },
  { question: "What kinds of Kokomo organizations do you work with?", answer: "We focus on small and midsize organizations, including financial firms, industrial and manufacturing businesses, medical practices, nonprofits, and law offices. We build support around your people, systems, and day-to-day work." },
  { question: "Can you work with our current IT employee or provider?", answer: "Yes. Co-managed work can add helpdesk capacity, security expertise, project support, documentation, or planning. We agree on access, responsibilities, and escalation paths with your team." },
  { question: "How much does IT support in Kokomo cost?", answer: "Pricing is custom for every organization. We meet with you to understand your company, systems, support needs, and priorities, then discuss pricing and the proposed service scope." },
  { question: "How do we move from another IT provider?", answer: "A transition can cover account and vendor access, device and network records, backups, open issues, and support responsibilities. We plan the handoff around your team and the systems it depends on." },
  { question: "Can we visit Mission’s Kokomo office?", answer: "Yes. Clients are welcome to visit our local office at 400 N Main St, Kokomo, IN 46901. You can also call (765) 245-8515 to talk with the team." },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://missionts.com/kokomo-in#service",
  name: "Business IT support in Kokomo, Indiana",
  serviceType: ["Business IT support", "Managed IT", "Cybersecurity", "Microsoft 365 support", "IT consulting", "Business networking", "Structured cabling", "Physical security"],
  areaServed: [{ "@type": "City", name: "Kokomo, Indiana" }, { "@type": "AdministrativeArea", name: "Howard County, Indiana" }],
  provider: { "@id": BUSINESS_ID },
  url: "https://missionts.com/kokomo-in",
};

const steps = [
  ["01", "Start with your operation", "Share your locations, users, systems, recurring issues, and upcoming changes."],
  ["02", "Agree on the priorities", "Clarify responsibilities, security needs, onsite expectations, costs, and the best first step."],
  ["03", "Build a practical plan", "Document what matters, address the highest-impact gaps, and plan improvements around your work."],
];

export default function KokomoPage() {
  return (
    <main>
      <SiteHeader />
      <FaqPageJsonLd items={faqs} />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "IT support in Kokomo, Indiana", path: "/kokomo-in" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="relative isolate overflow-hidden bg-mission-ink text-white">
        <Image src="/photos/kokomo-downtown.jpg" alt="Downtown Kokomo, Indiana, with historic storefronts along the street" fill priority sizes="100vw" quality={80} className="object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 z-10 bg-gradient-to-r from-mission-ink/95 via-mission-ink/82 to-mission-ink/40" />
        <div className="relative z-20 mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-7 text-xs text-slate-300"><Link href="/" className="underline-offset-4 hover:underline">Home</Link><span aria-hidden="true"> / </span>Kokomo, Indiana</nav>
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-mission-gold">Serving Kokomo & Howard County</p>
            <h1 className="mt-4 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">Business IT support in Kokomo, Indiana.<span className="mt-2 block text-mission-gold">A local team for the work you do.</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">Mission provides managed IT, helpdesk support, cybersecurity, Microsoft 365, and consulting for small and midsize Kokomo organizations. From everyday remote support to hands-on onsite help, our local team keeps your people and technology working together.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-mission-gold px-5 py-3 font-semibold text-mission-ink">Talk about your IT <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link><a href="tel:+17652458515" className="rounded-lg border border-white/35 px-5 py-3 font-medium text-white">(765) 245-8515</a></div>
            <p className="mt-4 text-sm text-slate-300">Kokomo home base · Remote support · Coordinated onsite service</p>
          </div>
        </div>
      </section>

      <SupportStats />
      <KokomoRescueFeature />

      <section className="px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-medium tracking-tight text-mission-navy">Helping Kokomo Rescue Mission do more with technology.</h2>
            <p className="mt-5 leading-7 text-slate-600">When Kokomo Rescue Mission moved its IT support to Mission, we helped modernize its systems, move its work to the cloud, and build custom solutions around daily needs. The changes reduced technology costs and improved day-to-day efficiency, giving the organization better tools to carry out its work.</p>
            <Link href="/kokomo-microsoft-365" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-mission-navy underline-offset-4 hover:underline">Explore Microsoft 365 and cloud support <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-mission-navy px-6 py-14 text-white lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-medium tracking-tight">Know what to expect when you need IT help.</h2>
          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {[
              ["Remote support", "Resolution SLO of less than one hour for remote support."],
              ["Onsite support", "Response target of less than one day after ticket escalation, with same-day onsite support for emergencies."],
              ["Support coverage", "Normal business-hours support and after-hours support, with coverage defined in your agreement."],
            ].map(([heading, text]) => <article key={heading} className="border-t border-white/25 pt-5"><h3 className="text-lg font-medium text-mission-gold">{heading}</h3><p className="mt-3 leading-7 text-slate-200">{text}</p></article>)}
          </div>
          <p className="mt-7 text-sm leading-6 text-slate-300">SLO means service-level objective. We discuss the scope and measurement of these targets with you as part of your service agreement.</p>
        </div>
      </section>

      <section className="px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl"><p className="text-xs font-medium uppercase tracking-widest text-mission-navy">Business IT support in Kokomo</p><h2 className="mt-3 text-3xl font-medium tracking-tight text-mission-navy sm:text-4xl">From the front desk to the facility floor.</h2><p className="mt-5 leading-7 text-slate-600">A professional office, a production environment, and a community organization rely on different systems. But every team needs a dependable way to get help, protect information, keep devices connected, and plan ahead. We bring those needs into one clear conversation.</p></div>
          <div className="mt-9 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">{services.map((item) => <article key={item.title} className="border-t border-slate-200 pt-5"><h3 className="text-lg font-medium text-mission-navy">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p><Link href={item.href} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-mission-navy underline-offset-4 hover:underline">Explore this service <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link></article>)}</div>
        </div>
      </section>

      <section className="bg-mission-mist px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="text-xs font-medium uppercase tracking-widest text-mission-navy">Technology with local context</p><h2 className="mt-3 text-3xl font-medium tracking-tight text-mission-navy">Support shaped around the way Kokomo works.</h2><p className="mt-5 leading-7 text-slate-600">Organizations here may need to keep office teams, connected equipment, multiple facilities, and customer-facing services working together. A useful IT plan starts with how people actually work, what cannot stop, and where a technology issue has the greatest impact.</p><p className="mt-4 leading-7 text-slate-600">We work with small and midsize Kokomo organizations as their IT partner or alongside internal staff and other providers. Remote help handles many everyday needs, with onsite support for projects and issues that require a visit.</p><Link href="/about" className="mt-5 inline-block text-sm font-medium text-mission-navy underline underline-offset-4">Meet the Mission team</Link></div>
          <div className="grid gap-6 sm:grid-cols-2">{[
            ["Financial firms", "Support staff access to business applications, Microsoft 365, and sensitive client information with clear security and support responsibilities."],
            ["Industrial & manufacturing", "Plan connectivity, device security, and support around production systems and work that depends on reliable uptime."],
            ["Medical practices", "Keep care teams connected to their applications, devices, and communications with dependable IT support.", "/healthcare"],
            ["Nonprofits", "Build support, security, and technology plans around staff capacity and budget priorities."],
            ["Legal practices", "Help law office teams manage accounts, devices, Microsoft 365, and access to the information their work depends on."],
          ].map(([heading, text, href]) => <article key={heading} className="border-t border-slate-300 pt-5"><h3 className="font-medium text-mission-navy">{heading}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>{href && <Link href={href} className="mt-3 inline-block text-sm font-medium text-mission-navy underline underline-offset-4">Explore healthcare IT support</Link>}</article>)}</div>
        </div>
      </section>

      <section className="px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl"><div className="max-w-3xl"><p className="text-xs font-medium uppercase tracking-widest text-mission-navy">A regional partner, a clear plan</p><h2 className="mt-3 text-3xl font-medium tracking-tight text-mission-navy">Know who owns the next step.</h2><p className="mt-5 leading-7 text-slate-600">Start with the systems and responsibilities you have today. Then make changes in an order your team can manage.</p></div><div className="mt-9 grid gap-7 md:grid-cols-3">{steps.map(([number, heading, text]) => <article key={number} className="border-t border-slate-200 pt-5"><span className="text-xs text-mission-navy">{number}</span><h3 className="mt-3 font-medium text-mission-navy">{heading}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></article>)}</div></div>
      </section>

      <section className="bg-mission-mist px-6 py-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl"><p className="text-xs font-medium uppercase tracking-widest text-mission-navy">More from Mission</p><h2 className="mt-3 text-3xl font-medium tracking-tight text-mission-navy">Explore nearby services and resources.</h2><div className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">{[
          ["Managed IT services", "/managed-it"], ["Central Indiana service area", "/managed-it-central-indiana"], ["IT services in Peru", "/peru-in"], ["Cyber insurance for small business", "/resources/cyber-insurance-small-business"], ["Services overview", "/services"], ["Meet our team", "/about"],
        ].map(([label, href]) => <Link key={href} href={href} className="group flex items-center justify-between border-t border-slate-300 py-4 text-sm font-medium text-mission-navy hover:text-mission-ink">{label}<ArrowRightIcon aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>)}</div></div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14 lg:py-16">
        <p className="text-xs font-medium uppercase tracking-widest text-mission-navy">Questions about IT support in Kokomo</p><h2 className="mt-3 text-3xl font-medium tracking-tight text-mission-navy">Straight answers before you make a change.</h2>
        <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">{faqs.map(({ question, answer }) => <details key={question} className="py-5"><summary className="cursor-pointer font-medium leading-7 text-mission-navy">{question}</summary><p className="mt-3 leading-7 text-slate-600">{answer}</p></details>)}</div>
      </section>

      <section id="contact" className="scroll-mt-28 bg-mission-navy px-6 py-14 text-white lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-medium uppercase tracking-widest text-mission-gold">Let’s talk about your Kokomo organization</p><h2 className="mt-3 text-3xl font-medium tracking-tight">A clearer next step for your IT.</h2><p className="mt-5 leading-7 text-slate-200">Meet with us to discuss your company, systems, and support needs. Pricing is custom for every organization and discussed after we understand what you need.</p><p className="mt-5 leading-7 text-slate-200">Clients are welcome at our local office.</p><address className="mt-2 not-italic leading-7 text-slate-200">400 N Main St<br />Kokomo, IN 46901</address><a href="tel:+17652458515" className="mt-6 inline-block text-xl font-medium text-white">(765) 245-8515</a><p className="mt-2 text-sm text-slate-200">Prefer email? <a href="mailto:sales@missionts.com" className="underline underline-offset-4">sales@missionts.com</a></p></div><ContactForm /></div>
      </section>
      <SiteFooter />
    </main>
  );
}
