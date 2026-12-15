import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const providerModels = [
  {
    model: "Break-fix support",
    fit: "Occasional repairs, with someone inside the firm coordinating the rest.",
    verify: "Who owns security updates, monitoring, backups, and planning between service calls?",
  },
  {
    model: "General small-business MSP",
    fit: "Ongoing helpdesk, maintenance, security, and technology guidance.",
    verify: "Which safeguards are included, how are requests prioritized, and what costs extra?",
  },
  {
    model: "Co-managed IT",
    fit: "An internal IT person or technology lead needs added capacity.",
    verify: "Which responsibilities belong to the MSP, and which remain with the firm?",
  },
  {
    model: "MSP plus outside advisor",
    fit: "Ongoing IT operations plus a focused security or compliance assessment.",
    verify: "How will the MSP coordinate technical changes with the advisor and firm leadership?",
  },
];

const questions = [
  "Is multifactor authentication required for email, remote access, and administrator accounts?",
  "How are security updates applied and monitored?",
  "Are backups protected from routine user accounts, and are restores tested?",
  "Who reviews security alerts, and what happens when one needs attention?",
  "Is there an incident plan with decision-makers and outside contacts?",
];

const proposalItems = [
  "Helpdesk hours, response targets, and escalation",
  "Included security tools and who monitors them",
  "Backup coverage and restore testing",
  "User onboarding, offboarding, and account reviews",
  "Cloud administration and vendor coordination",
  "Compliance documentation and questionnaire assistance",
  "Projects, onsite work, and after-hours support",
  "Contract terms, price changes, and transition assistance",
];

export function LawOfficeManagedITArticle() {
  return (
    <div className="space-y-8">
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-mission-ink p-7 text-white sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-gold">Start with what the firm needs</p>
          <p className="mt-4 max-w-4xl text-xl font-semibold leading-8 text-slate-100 sm:text-2xl">
            Your MSP does not have to work only with law firms. It should be able to explain how it will protect your information, keep work moving, and coordinate with the other providers your practice depends on.
          </p>
          <p className="mt-4 max-w-4xl leading-7 text-slate-300">Useful legal technology services can come from a provider that supports other small businesses too, as long as its capabilities and responsibilities are clear.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Clear security ownership", "Written support expectations", "Practical vendor coordination"].map((item, index) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="text-xs font-black tracking-widest text-mission-gold">0{index + 1}</span>
                <p className="mt-2 font-bold text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex items-center gap-3">
            <ShieldCheckIcon aria-hidden="true" className="h-7 w-7 text-mission-navy" />
            <h2 className="text-2xl font-black tracking-tight text-mission-ink">Compare the support models</h2>
          </div>
          <p className="mt-3 max-w-4xl leading-7 text-slate-600">The best fit depends on how much technology work the firm can manage internally and how much ongoing ownership it wants from a provider.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {providerModels.map((item, index) => (
              <section key={item.model} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mission-navy text-sm font-black text-mission-gold">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-extrabold text-mission-ink">{item.model}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{item.fit}</p>
                    <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-600"><span className="font-extrabold text-mission-navy">Ask:</span> {item.verify}</p>
                  </div>
                </div>
              </section>
            ))}
          </div>
          <p className="mt-5 rounded-xl bg-mission-mist p-4 text-sm leading-6 text-slate-600">A “legal-focused” label can be useful context, but it does not prove that a provider’s controls, response commitments, or service scope fit your office. Ask for specifics and evidence.</p>
        </div>
      </article>

      <section id="security" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl bg-mission-navy p-7 text-white sm:p-9">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-gold">01 · Security</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight">Look for work that happens before a ticket.</h2>
          <p className="mt-4 leading-7 text-slate-200">A provider that only responds when someone reports a problem may leave important security work unowned. Ask how account security, device updates, endpoint protection, email safeguards, backups, and incident preparation are handled. IT security for law firms is about clear ownership of these basics, not a label alone.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
          <h3 className="text-xl font-black text-mission-ink">Questions to ask</h3>
          <ul className="mt-5 space-y-3">
            {questions.map((question) => <li key={question} className="flex gap-3 leading-7 text-slate-600"><CheckCircleIcon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-mission-navy" />{question}</li>)}
          </ul>
        </div>
      </section>

      <section id="responsiveness" className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-navy">02 · Responsiveness</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-mission-ink">Define what “fast support” means.</h2>
        <p className="mt-4 max-w-4xl text-lg leading-8 text-slate-600">An acknowledgment, active troubleshooting, and a resolution are different milestones. Ask the MSP to define its response targets, coverage hours, priorities, escalation process, and update expectations in writing. Dependable small law office IT support gives staff a clear next step when a problem interrupts their work.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["First response", "Who acknowledges the request, how quickly, and what happens next?"],
            ["Ownership", "Who keeps responsibility when another technician or vendor is needed?"],
            ["Updates", "How often will staff hear what is affected and when to expect another update?"],
          ].map(([title, detail]) => <div key={title} className="rounded-2xl bg-mission-mist p-5"><h3 className="font-extrabold text-mission-navy">{title}</h3><p className="mt-2 leading-7 text-slate-600">{detail}</p></div>)}
        </div>
      </section>

      <section id="client-information" className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-navy">03 · Client information</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-mission-ink">Protect information across people, devices, and vendors.</h2>
          <p className="mt-4 leading-7 text-slate-600">Law offices manage confidential information in email, document systems, case-management platforms, devices, and cloud accounts. Ask how access is limited, administrator privileges are reviewed, former staff are offboarded, and suspected incidents are handled.</p>
          <p className="mt-4 leading-7 text-slate-600">The ABA Model Rule 1.6 discusses lawyers’ duty to make reasonable efforts to prevent unauthorized disclosure of or access to information relating to a client’s representation. State rules govern, so the firm should confirm its obligations with qualified counsel. <a href="https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_6_confidentiality_of_information/" target="_blank" rel="noopener noreferrer" className="font-bold text-mission-navy underline decoration-mission-gold underline-offset-4">Read the ABA rule and comments.</a></p>
        </div>
        <div className="rounded-3xl bg-amber-50 p-7 sm:p-9">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-800">Keep the roles clear</p>
          <h3 className="mt-3 text-2xl font-black tracking-tight text-mission-ink">Technology support is one part of the picture.</h3>
          <p className="mt-4 leading-7 text-slate-700">An MSP can help operate and document technical safeguards. It does not decide whether a communication is privileged, interpret every professional obligation, or guarantee compliance with every law, client contract, or insurer requirement.</p>
          <p className="mt-4 leading-7 text-slate-700">Ask who coordinates with the firm, insurer, legal counsel, and software vendors if an incident occurs—and what information each party is expected to provide.</p>
        </div>
      </section>

      <section id="cloud-compliance" className="rounded-3xl bg-mission-ink p-7 text-white sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-gold">04 · Cloud, compliance, and data protection</p>
        <div className="mt-3 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black tracking-tight">Clarify who owns each system.</h2>
            <p className="mt-4 leading-7 text-slate-200">Cloud email, file sharing, document management, and legal practice software can support flexible work, but the firm still needs to understand who manages accounts, permissions, retention, backups, vendor relationships, and recovery. Effective cloud services for legal practices make those responsibilities clear. “It is in the cloud” does not answer who verifies access or confirms that important information can be restored.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-extrabold">Compliance help should be specific</h3>
            <p className="mt-3 leading-7 text-slate-200">Some MSPs help inventory systems, gather technical evidence, explain controls for insurance questionnaires, and track remediation. Others focus on day-to-day support. Ask what is included and whether formal assessments require a separate advisor. Good compliance and data protection planning also draws on your firm’s counsel and other qualified advisors.</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">The <a href="https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20" target="_blank" rel="noopener noreferrer" className="font-bold text-white underline decoration-mission-gold underline-offset-4">NIST Cybersecurity Framework 2.0</a> can help organize cybersecurity risk discussions; using a framework does not by itself certify compliance.</p>
          </div>
        </div>
      </section>

      <section id="compare-proposals" className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-navy">05 · Compare the proposal</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-mission-ink">Compare scope, not just monthly price.</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-600">A low monthly fee can leave important work outside the agreement. A higher fee may include services the office does not need. Put each provider’s written scope side by side before comparing price.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {proposalItems.map((item) => <li key={item} className="flex gap-3 rounded-xl bg-mission-mist p-4 leading-6 text-slate-700"><CheckCircleIcon aria-hidden="true" className="h-5 w-5 shrink-0 text-mission-navy" />{item}</li>)}
        </ul>
      </section>

      <section className="rounded-3xl border border-mission-gold/50 bg-white p-7 shadow-sm sm:p-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mission-navy">A practical next step</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-mission-ink">Choose the provider that can show its work.</h2>
        <p className="mt-4 max-w-4xl leading-7 text-slate-600">List the systems your office depends on, the information they hold, and the problems that most disrupt client work. Interview providers against the same criteria. Ask for sample reporting, written service targets, clear security ownership, and a list of work outside the agreement. Review the proposed agreement with appropriate legal and business advisors.</p>
        <p className="mt-4 max-w-4xl leading-7 text-slate-600">A general MSP can be a strong fit when it understands your business needs, communicates clearly, and follows through on defined responsibilities. The label matters less than the evidence and the working relationship.</p>
        <Link href="/#contact" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-mission-gold px-6 py-3.5 font-extrabold text-mission-ink transition hover:brightness-105">Talk with Mission <ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></Link>
      </section>
    </div>
  );
}
