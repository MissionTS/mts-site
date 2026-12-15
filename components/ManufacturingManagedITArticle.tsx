import Link from "next/link";

const evaluationItems = [
  ["Support availability", "Hours, contact methods, after-hours process, and covered incident types"],
  ["Response commitments", "What starts the clock, severity levels, and response versus resolution targets"],
  ["Software updates", "Systems covered, update schedule, testing, exceptions, and reporting"],
  ["Production coordination", "Approval roles, vendor involvement, maintenance windows, and recovery steps"],
  ["Service scope", "Users, devices, locations, security, backups, projects, and onsite work"],
  ["Planning and communication", "Account contact, meeting cadence, roadmap, budget discussions, and reporting"],
];

const questions = [
  ["Does 24/7 monitoring mean 24/7 helpdesk support?", "Not necessarily. Monitoring means systems can be watched for alerts outside regular business hours. Helpdesk availability and after-hours incident response are separate commitments. Ask what each term means in the service agreement."],
  ["Should an MSP install updates on production equipment?", "Only through a process agreed upon with your organization and, where appropriate, the equipment or software vendor. Confirm who approves changes, when they can happen, how they are tested, and how the system can be recovered if an update causes problems."],
  ["What should be included in small business IT support?", "That depends on your needs and contract. Common services include employee support, device management, monitoring, maintenance, cybersecurity, backups, and technology planning. Confirm which services, users, devices, and locations are included."],
  ["How can a small manufacturer tell whether an MSP is a good fit?", "Ask the provider to explain its service scope, support hours, response targets, update process, production-system boundaries, and planning approach. Then compare those answers to the way your business operates and the technology your team depends on."],
];

export function ManufacturingManagedITArticle() {
  return (
    <article className="space-y-8">
      <section className="rounded-3xl bg-mission-navy p-7 text-white sm:p-10">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-gold">A practical buyer’s guide</p>
        <p className="mt-4 max-w-4xl text-xl font-semibold leading-8 text-slate-100 sm:text-2xl">
          Choosing managed IT services for a small business is about more than finding someone to fix computers. For a manufacturer, the right provider should support employees, maintain business systems, and coordinate technology work around production.
        </p>
        <p className="mt-4 max-w-4xl leading-7 text-slate-200">Start with how your operation runs. Make sure you understand what is covered, when support is available, how software updates are handled, and who coordinates work involving production equipment.</p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
        <h2 className="text-3xl font-black tracking-tight text-mission-ink">Start with the systems your business depends on</h2>
        <p className="mt-4 leading-7 text-slate-600">A small manufacturer may rely on office computers, email, cloud software, file storage, servers, Wi-Fi, production scheduling tools, and systems connected to the plant floor. Those systems have different roles and risks.</p>
        <p className="mt-4 leading-7 text-slate-600">Make a simple list of the systems employees use every day, the devices and locations that need support, the technology that could interrupt production if unavailable, the vendors responsible for specialized equipment, and the problems taking time away from your team. This helps an MSP explain what it can manage directly and what needs coordination with your staff or equipment vendors.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl bg-mission-ink p-7 text-white sm:p-9">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-gold">Support that fits the shift</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight">Ask what support means in practice.</h2>
          <p className="mt-4 leading-7 text-slate-200">“Responsive support” and “24/7 IT support” can mean different things. A provider might monitor systems after hours, accept help requests around the clock, or respond to specific urgent incidents. Those are different commitments.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
          <h3 className="text-xl font-black text-mission-ink">Questions to ask</h3>
          <ul className="mt-5 space-y-3 leading-7 text-slate-600">
            {["When can employees contact the support team, and how do they submit a request?", "What is the response target for urgent and routine issues?", "Does the provider promise a response, a resolution, or both?", "What happens after hours, on weekends, or during holidays?", "Is after-hours support included or billed separately?"].map((question) => <li key={question} className="border-b border-slate-100 pb-3 last:border-0">{question}</li>)}
          </ul>
          <p className="mt-4 leading-7 text-slate-600">Get the answers in writing. Clear expectations help employees know where to turn and help leaders understand the coverage they are buying.</p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-navy">Software updates and security</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-mission-ink">Understand how patching is managed.</h2>
        <p className="mt-4 leading-7 text-slate-600">Regular software updates help address known security weaknesses and keep systems supported. Your provider should explain how updates are tracked, scheduled, tested, and reported, including how exceptions are handled.</p>
        <p className="mt-4 leading-7 text-slate-600">Production-connected equipment may need additional coordination. Updates can affect compatibility or availability, so OT work should follow an agreed process with the people responsible for production and equipment. <a className="font-semibold text-mission-navy underline decoration-mission-gold underline-offset-4" href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf#page=94" target="_blank" rel="noreferrer">NIST guidance on operational technology security</a> recommends testing OT patches where possible and planning around maintenance windows with a recovery plan in place.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {["Which devices, applications, and systems are covered?", "How are updates tested and scheduled?", "Who approves updates that could affect production?", "How are unsupported or delayed updates documented?", "What protections are used when an update must wait?", "How will we know what is updated and what needs attention?"].map((item, index) => <div key={item} className="flex gap-3 rounded-2xl bg-mission-mist p-4"><span className="font-black text-mission-navy">0{index + 1}</span><p className="leading-6 text-slate-700">{item}</p></div>)}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-mission-mist p-7 sm:p-9">
          <h2 className="text-3xl font-black tracking-tight text-mission-ink">Look for a clear service scope</h2>
          <p className="mt-4 leading-7 text-slate-600">Managed IT can combine helpdesk support, device management, monitoring, maintenance, cybersecurity, backup planning, and technology guidance. The exact mix varies by provider and agreement.</p>
          <ul className="mt-5 space-y-3 leading-7 text-slate-700">
            {["Users, devices, and locations covered", "Helpdesk hours and onsite support terms", "Monitoring, maintenance, and security responsibilities", "Backup and recovery ownership", "Project work and services billed separately", "Third-party vendors or systems outside the scope"].map((item) => <li key={item} className="flex gap-3"><span className="font-black text-mission-navy">✓</span>{item}</li>)}
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
          <h2 className="text-3xl font-black tracking-tight text-mission-ink">Make planning part of the relationship</h2>
          <p className="mt-4 leading-7 text-slate-600">An MSP should help you make decisions before they become emergencies. That may include replacing aging equipment, planning for growth, reviewing security priorities, coordinating vendors, and budgeting for upcoming work.</p>
          <p className="mt-4 leading-7 text-slate-600">Ask how often you will meet with your account contact, what those meetings cover, and whether you will receive a roadmap with priorities, timing, and expected costs. If you already have internal IT staff, define which responsibilities stay in-house and where the provider adds capacity.</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl bg-mission-ink text-white">
        <div className="p-7 sm:p-10">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mission-gold">Compare proposals clearly</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight">Use the same questions with every provider.</h2>
          <div className="mt-7 overflow-x-auto rounded-2xl border border-white/15">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-white/10 text-mission-gold"><tr><th className="px-5 py-4 font-extrabold">What to compare</th><th className="px-5 py-4 font-extrabold">What to get in writing</th></tr></thead>
              <tbody>{evaluationItems.map(([topic, detail]) => <tr key={topic} className="border-t border-white/10"><th scope="row" className="px-5 py-4 font-bold text-white">{topic}</th><td className="px-5 py-4 leading-6 text-slate-200">{detail}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
        <h2 className="text-3xl font-black tracking-tight text-mission-ink">Choose a partner that fits your operation</h2>
        <p className="mt-4 leading-7 text-slate-600">The largest provider or longest service list is not automatically the right fit. Consider how well the provider understands your environment, communicates with your team, and coordinates work with production and equipment vendors.</p>
        <p className="mt-4 leading-7 text-slate-600">Mission Technology Solutions serves manufacturers and other organizations across Central Indiana. Our managed IT services include user support, monitoring and maintenance, patching, alert response, cybersecurity and recovery planning, network support, and technology planning. <Link href="/managed-it-central-indiana" className="font-semibold text-mission-navy underline decoration-mission-gold underline-offset-4">Learn about Mission’s Central Indiana services</Link>. Service scope and support hours should be confirmed for your environment and agreement.</p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
        <h2 className="text-3xl font-black tracking-tight text-mission-ink">Common questions</h2>
        <div className="mt-6 divide-y divide-slate-200">{questions.map(([question, answer]) => <div key={question} className="py-5 first:pt-0 last:pb-0"><h3 className="text-lg font-extrabold text-mission-navy">{question}</h3><p className="mt-2 leading-7 text-slate-600">{answer}</p></div>)}</div>
      </section>
    </article>
  );
}
