import { withSeoMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { KokomoServicePage } from "@/components/KokomoServicePage";

const path = "/kokomo-business-phone-systems";
const title = "Kokomo Business Phone Systems & VoIP | Mission Connect";
const description = "Mission Connect helps Kokomo businesses plan VoIP calling, call routing, number porting, and mobile options around how their teams work.";
const faqs = [
  { question: "What is Mission Connect?", answer: "Mission Connect is Mission Technology Solutions’ business phone and VoIP service. We help plan call flows, configure users and devices, coordinate number porting when available, and support changes as your organization grows." },
  { question: "Can our business keep its existing phone numbers?", answer: "In many cases, existing numbers can be ported to a new provider. We can review your numbers and account details, then coordinate with the carrier on eligibility, timing, and the transition plan." },
  { question: "Will VoIP work with our current internet connection?", answer: "Call quality depends on the reliability and capacity of your internet connection and local network. We can review network readiness before a transition and identify issues that may need attention." },
  { question: "Can employees answer business calls from mobile devices?", answer: "Depending on the selected platform and configuration, employees may be able to use a mobile app or softphone alongside desk phones. We can map the right options to each role." },
  { question: "Can Mission Connect set up call routing and auto attendants?", answer: "Yes. We can plan greetings, business-hour schedules, call queues, voicemail, and routing so callers have a clear path to the right person or team." },
  { question: "How disruptive is switching phone systems?", answer: "The transition plan depends on your carrier, number-porting dates, devices, and call flows. We document the current setup, coordinate timing, configure and test the new system, and help prepare staff for the change." },
  { question: "Does Mission Connect serve businesses outside Kokomo?", answer: "Mission is based in Kokomo and coordinates remote and onsite services for organizations in Howard County and across Central Indiana. Scheduling depends on the project and service arrangement." },
];

export const metadata: Metadata = withSeoMetadata({ title, description }, path);

export default function KokomoBusinessPhoneSystemsPage() {
  return (
    <KokomoServicePage
      breadcrumbPath={path}
      service="Business Phone Systems & VoIP"
      title="Business calling, built for Kokomo."
      accent="Meet Mission Connect."
      intro="Bring business calls, number porting, mobile options, and call routing into one system your team can manage. Mission Connect helps Kokomo organizations plan and support business VoIP around how customers reach them."
      image="/photos/managed-it-team.jpg"
      imageAlt="Mission team collaborating around a laptop in a modern office"
      localDescription="A business phone system needs to match how customers call and how your team works. We map who answers, what happens when lines are busy, how calls move after hours, and which employees need desk, desktop, or mobile calling. Then we review your current numbers, carrier, internet connection, locations, and must-have features before planning a change."
      services={[
        { title: "VoIP calling & user setup", text: "Plan business calling, user roles, and device options around the people who answer and make calls." },
        { title: "Number porting & transition", text: "Review existing business numbers and coordinate transfer timing with the carrier when numbers are eligible." },
        { title: "Call routing & auto attendants", text: "Set up greetings, business hours, department routing, and clear paths for callers." },
        { title: "Queues, shared lines & voicemail", text: "Organize calls for shared departments and define how missed calls and messages are handled." },
        { title: "Desk phones, desktop & mobile", text: "Choose devices and softphone options to fit each role and work location." },
        { title: "Network readiness & ongoing support", text: "Review connectivity needs, test the call flow, and support user changes and troubleshooting after setup." },
      ]}
      faqs={faqs}
    />
  );
}
