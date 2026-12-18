import type { Metadata } from "next";
import { withSeoMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqPageJsonLd } from "@/components/StructuredData";
import ResourcesClient from "@/components/ResourcesClient";
import { ResourceErrorBoundary } from "@/components/ResourceErrorBoundary";
import { itProviderFaqs } from "@/lib/itProviderFaqs";
export const metadata: Metadata = withSeoMetadata({ title: "Knowledge Hub | Mission Technology Solutions", description: "Practical managed IT, cybersecurity, Microsoft 365, and AI guidance for Indiana businesses, from first questions to next steps." }, "/resources");
export default function ResourcesPage() { return <><BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Knowledge Hub", path: "/resources" }]} /><FaqPageJsonLd items={itProviderFaqs} /><ResourceErrorBoundary><ResourcesClient /></ResourceErrorBoundary></>; }
