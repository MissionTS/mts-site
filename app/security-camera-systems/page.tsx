import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon, EyeIcon, LockClosedIcon, MapPinIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUSINESS_ID } from "@/lib/seo";

const path = "/security-camera-systems";
const title = "Commercial Security Camera Installation in Indiana | Mission";
const description = "Mission designs, installs, and supports commercial security camera systems across Central Indiana, connecting camera coverage, recording, network security, and access control.";

export const metadata: Metadata = {
  metadataBase: new URL("https://missionts.com"),
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", title, description, url: path, siteName: "Mission Technology Solutions" },
  twitter: { card: "summary_large_image", title, description },
};

const faqs = [
  { question: "Where does Mission install business security camera systems?", answer: "Mission is based in Kokomo and supports commercial camera and physical security projects across Central Indiana, including Kokomo, Peru, Logansport, Carmel, Westfield, and Indianapolis. Contact us to discuss your site and project scope." },
  { question: "Can you design camera placement for our building?", answer: "Yes. We start with the areas and events you need to see, then review sightlines, mounting locations, lighting, image detail, privacy, cabling, network capacity, and recording needs before recommending a layout." },
  { question: "Can you install cameras and access control together?", answer: "Yes. Cameras and controlled doors can be planned as one facility security project. We consider door schedules, credentials, authorized users, event review, network and power requirements, and how the systems should be managed." },
  { question: "Can Mission work with cameras we already have?", answer: "Often. We can review existing cameras, recording equipment, cabling, network configuration, and management access to identify what can be retained, expanded, or should be replaced." },
  { question: "Can staff view cameras remotely?", answer: "Many current platforms support secure remote viewing for approved users. The setup should include individual accounts, appropriate permissions, multifactor authentication where available, and a clear process for removing access when roles change." },
  { question: "What affects the cost of a commercial camera system?", answer: "Project cost depends on the number and type of cameras, building layout, mounting and cabling work, recording and retention needs, network or power upgrades, integrations, and installation conditions. A site review helps turn those variables into a clear scope." },
];

const designQuestions = [
  { title: "What do you need to see?", text: "A wide overview, a specific doorway, a loading area, or activity across a large space call for different camera positions and image detail." },
  { title: "What changes between day and night?", text: "Lighting, glare, weather, distance, and obstructions can change what a camera captures. We plan views around real operating conditions." },
  { title: "Who needs access to footage?", text: "Give staff the access they need, keep sensitive views limited, and make account ownership clear when employees or vendors change." },
  { title: "How long should video be retained?", text: "Retention affects storage, licensing, and cost. Choose a period that matches business needs, internal policy, and applicable requirements." },
];

const steps = [
  { number: "01", title: "Walk the site", text: "We learn how the property is used, identify priority areas, review existing equipment, and understand project constraints." },
  { number: "02", title: "Map views and infrastructure", text: "We plan camera locations, cabling, power, network capacity, recording, access permissions, and the work required to install cleanly." },
  { number: "03", title: "Install and configure", text: "We install and configure the agreed system, coordinate with other trades where needed, and check that views and connections work as intended." },
  { number: "04", title: "Hand off with clarity", text: "We document the equipment and access, show approved users how to review footage, and explain support and maintenance responsibilities." },
];

export default function SecurityCameraSystemsPage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `https://missionts.com${path}#service`,
      name: "Commercial Security Camera Systems",
      serviceType: "Commercial security camera installation",
      description,
      url: `https://missionts.com${path}`,
      provider: { "@id": BUSINESS_ID },
      areaServed: ["Kokomo, Indiana", "Peru, Indiana", "Logansport, Indiana", "Carmel, Indiana", "Westfield, Indiana", "Indianapolis, Indiana", "Central Indiana"].map((name) => ({ "@type": "AdministrativeArea", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://missionts.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://missionts.com/services" },
        { "@type": "ListItem", position: 3, name: "Security Camera Systems", item: `https://missionts.com${path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];

  return (
    <main>
      <SiteHeader />
      {structuredData.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}

      <section className="relative isolate overflow-hidden bg-mission-ink text-white">
        <Image src="/photos/physical-security-monitoring.jpg" alt="Security camera feeds monitored for a commercial facility" fill priority sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-mission-ink via-mission-ink/95 to-mission-navy/75" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-mission-gold">Commercial security camera installation · Central Indiana</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Commercial security cameras, designed for <span className="text-mission-gold">your site.</span></h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">Mission plans, installs, and supports business security camera systems across Central Indiana. We connect clear camera views with the cabling, network, recording, access permissions, and support behind them.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/#contact" className="inline-flex items-center gap-2 rounded-xl bg-mission-gold px-6 py-3.5 font-extrabold text-mission-ink transition hover:brightness-105">Plan a site walkthrough <ArrowRightIcon className="h-4 w-4" /></Link>
              <a href="tel:+17652458515" className="rounded-xl border border-white/25 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">Call (765) 245-8515</a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-200">
              {["Camera placement", "Cabling & network", "Recording & remote viewing"].map((item) => <span key={item} className="inline-flex items-center gap-2"><CheckCircleIcon className="h-5 w-5 text-mission-gold" />{item}</span>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-3 rounded-[2rem] border border-mission-gold/40" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div><p className="text-xs font-black uppercase tracking-[0.18em] text-mission-gold">Start with the site</p><h2 className="mt-2 text-2xl font-black">A connected security plan</h2></div>
                <VideoCameraIcon className="h-10 w-10 shrink-0 text-mission-gold" />
              </div>
              <div className="mt-6 space-y-3">
                {["The views your team needs", "The network and power to support them", "The right people with the right access", "A clear owner for support and changes"].map((item, index) => <div key={item} className="flex items-center gap-4 rounded-xl border border-white/10 bg-mission-ink/45 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mission-gold text-sm font-black text-mission-ink">0{index + 1}</span><span className="font-semibold text-slate-100">{item}</span></div>)}
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-300">Designed around your building, your people, and what you need to be able to review.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-navy">More than mounting cameras</p><h2 className="mt-3 text-4xl font-black tracking-tight text-mission-ink">Good coverage starts with good questions.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {designQuestions.map((item, index) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-mission-mist p-6"><p className="text-sm font-black text-mission-gold">0{index + 1}</p><h3 className="mt-3 text-xl font-extrabold text-mission-ink">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-mission-ink py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-gold">Built around your operation</p><h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Camera plans for the places business happens.</h2><p className="mt-5 text-lg leading-8 text-slate-300">The right coverage depends on how people, products, visitors, and vehicles move through your facility. We start with those workflows and then design the system around the views that matter.</p></div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
            {[
              { title: "Manufacturing & warehouse", text: "Plan views around receiving, shipping, exterior doors, shared production paths, equipment areas, and the parts of the facility operations leaders need to review." },
              { title: "Offices & professional services", text: "Improve visibility at entrances, reception, parking, and restricted areas while keeping camera access limited and mindful of private conversations and work." },
              { title: "Healthcare, schools & community sites", text: "Consider public entrances, visitor movement, common spaces, controlled doors, and clear staff responsibilities for footage access and incident review." },
              { title: "Organizations with multiple sites", text: "Create a repeatable approach to camera placement, user permissions, recording expectations, documentation, and support across locations." },
            ].map((item) => <article key={item.title} className="bg-mission-ink p-7 sm:p-8"><h3 className="text-xl font-extrabold">{item.title}</h3><p className="mt-3 leading-7 text-slate-300">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-mission-mist py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-navy">One connected system</p><h2 className="mt-3 text-4xl font-black tracking-tight text-mission-ink sm:text-5xl">Camera coverage is only one part of the job.</h2><p className="mt-5 text-lg leading-8 text-slate-600">A camera system depends on the building and technology around it. When these pieces are planned together, the result is easier to use, support, and expand.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Useful camera views", text: "Choose locations and image detail around entrances, work areas, deliveries, parking, and the events people may need to investigate.", icon: EyeIcon },
              { title: "Ready infrastructure", text: "Plan cabling, PoE power, switch capacity, bandwidth, mounting, and network separation before installation day.", icon: VideoCameraIcon },
              { title: "Controlled access", text: "Set up individual accounts and sensible permissions for live views, recordings, exports, and system administration.", icon: LockClosedIcon },
              { title: "Supportable over time", text: "Document equipment and ownership, review updates and system health, and make future changes easier to manage.", icon: CheckCircleIcon },
            ].map((item) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><item.icon className="h-8 w-8 text-mission-navy" /><h3 className="mt-5 text-xl font-extrabold text-mission-ink">{item.title}</h3><p className="mt-3 leading-7 text-slate-600">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
          <div className="group relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-slate-100 shadow-2xl ring-1 ring-slate-900/10"><Image src="/photos/installations/security-camera-install.jpg" alt="Installed commercial security camera mounted on an exterior masonry wall" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[42%_25%] transition-transform duration-700 group-hover:scale-105" /><div className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-mission-ink/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg backdrop-blur">Installed on site</div></div>
          <div><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-navy">Designed for real environments</p><h2 className="mt-3 text-4xl font-black tracking-tight text-mission-ink sm:text-5xl">The right camera depends on the view.</h2><p className="mt-5 leading-8 text-slate-600">A loading dock, front desk, hallway, production floor, and parking lot do not ask the same thing of a camera. We help weigh field of view, distance, lighting, weather, image detail, recording needs, mounting, and platform management before equipment is selected.</p><p className="mt-4 leading-8 text-slate-600">Mission works with modern camera platforms including Verkada and Ubiquiti. We match the system to the site and the way your team plans to use it, rather than treating a camera count as the whole design.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/structured-cabling-security" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-mission-navy transition hover:border-mission-navy">Cabling & physical security</Link><Link href="/networking" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-mission-navy transition hover:border-mission-navy">Business networking</Link><Link href="/cybersecurity" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-mission-navy transition hover:border-mission-navy">Cybersecurity</Link></div></div>
        </div>
      </section>

      <section className="bg-mission-ink py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-gold">A clear installation process</p><h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">From first walkthrough to confident handoff.</h2></div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => <article key={step.number} className="border-t border-white/20 pt-6"><p className="text-sm font-black tracking-[0.18em] text-mission-gold">{step.number}</p><h3 className="mt-4 text-xl font-extrabold">{step.title}</h3><p className="mt-3 leading-7 text-slate-300">{step.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mission-navy py-20 text-white lg:py-24">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[36px] border-mission-gold/10" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-mission-gold"><MapPinIcon className="h-5 w-5" /> Kokomo is home</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Security camera installation for Kokomo businesses.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-200">Mission is based in Kokomo. We can walk your facility, talk through how the building operates, and plan camera coverage that fits your entrances, work areas, parking, and existing network.</p>
            <p className="mt-4 leading-7 text-slate-300">For local organizations, that means working with a nearby team that can connect the camera project to cabling, Wi-Fi, access control, cybersecurity, and the people who will use the system day to day.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kokomo-security-installation" className="inline-flex items-center gap-2 rounded-xl bg-mission-gold px-5 py-3 font-extrabold text-mission-ink transition hover:brightness-105">Kokomo cameras & access control <ArrowRightIcon className="h-4 w-4" /></Link>
              <Link href="/kokomo-in" className="rounded-xl border border-white/25 px-5 py-3 font-bold transition hover:bg-white/10">Kokomo IT services</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Walk the property", text: "Review sightlines, lighting, mounting locations, cabling paths, power, and areas where visibility matters." },
              { title: "Plan for daily use", text: "Decide who needs live views, who may review recordings, and how staff should handle an incident." },
              { title: "Connect the technology", text: "Check switch capacity, PoE, bandwidth, remote access, and how cameras fit the network and other building systems." },
              { title: "Make the handoff clear", text: "Document camera locations, user access, system ownership, and how your team can request changes or support." },
            ].map((item, index) => <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm"><span className="text-sm font-black tracking-[0.16em] text-mission-gold">0{index + 1}</span><h3 className="mt-3 text-lg font-extrabold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-navy">Security with people in mind</p><h2 className="mt-3 text-4xl font-black tracking-tight text-mission-ink">Useful footage. Thoughtful access.</h2><p className="mt-5 leading-8 text-slate-600">Video is sensitive business information. Decide who may watch or export footage, how long it is kept, how accounts are protected, and who responds when an incident needs review. Signage, privacy expectations, and retention rules should be considered as part of the project and reviewed with your organization’s appropriate advisors.</p><p className="mt-4 leading-8 text-slate-600">Networked cameras and recorders also need sensible security: unique credentials, limited administration, supported software, protected remote access, and a clear owner for updates. Mission’s IT and security experience helps connect the installation to the systems your organization already depends on.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Limit viewing and export access to approved roles.", "Use individual accounts instead of shared logins.", "Set retention based on actual business needs and policy.", "Protect remote access and review accounts when roles change.", "Keep camera and access-control equipment documented.", "Know who to call when a view, recording, or connection fails."].map((item) => <div key={item} className="flex gap-3 rounded-2xl bg-mission-mist p-5"><CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-mission-gold" /><span className="font-semibold leading-7 text-slate-700">{item}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-mission-mist py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <div><p className="text-sm font-black uppercase tracking-[0.18em] text-mission-navy">Questions, answered</p><h2 className="mt-3 text-4xl font-black tracking-tight text-mission-ink">Planning business security cameras in Indiana.</h2><p className="mt-5 leading-8 text-slate-600">Clear answers for organizations comparing a camera project or planning an upgrade.</p></div>
          <div className="space-y-4">{faqs.map((faq) => <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm open:shadow-md"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold text-mission-ink">{faq.question}<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mission-navy/10 text-xl text-mission-navy transition group-open:rotate-45">+</span></summary><p className="mt-4 border-t border-slate-100 pt-4 leading-7 text-slate-600">{faq.answer}</p></details>)}</div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mission-navy py-20 text-white lg:py-24">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,_rgba(211,166,59,0.2),_transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div><p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-mission-gold"><MapPinIcon className="h-5 w-5" /> Based in Kokomo · Serving Central Indiana</p><h2 className="mt-4 max-w-4xl text-4xl font-black tracking-tight sm:text-5xl">Let’s make the important views easier to see.</h2><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">Tell us about your building, the areas you want covered, and what you need to be able to review. We’ll help map a practical next step.</p><p className="mt-5 text-sm leading-6 text-slate-300">Serving Kokomo, Peru, Logansport, Carmel, Westfield, Indianapolis, and nearby Central Indiana communities.</p></div>
          <div className="flex flex-wrap gap-4 lg:flex-col"><Link href="/#contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-mission-gold px-6 py-3.5 font-extrabold text-mission-ink transition hover:brightness-105">Talk through your site <ArrowRightIcon className="h-4 w-4" /></Link><Link href="/kokomo-security-installation" className="rounded-xl border border-white/25 px-6 py-3.5 text-center font-bold transition hover:bg-white/10">See Kokomo security services</Link></div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

