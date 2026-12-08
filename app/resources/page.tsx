import type { Metadata } from "next";
import { withSeoMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, FaqPageJsonLd } from "@/components/StructuredData";
import ResourcesClient from "@/components/ResourcesClient";
import { ResourceErrorBoundary } from "@/components/ResourceErrorBoundary";
import { itProviderFaqs } from "@/lib/itProviderFaqs";
export const metadata: Metadata = withSeoMetadata({ title: "Knowledge Hub | Mission Technology Solutions", description: "Straight answers to common managed IT, MSP, and cybersecurity questions, plus practical guides for Indiana businesses." }, "/resources");
export default function ResourcesPage() { return <><BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Knowledge Hub", path: "/resources" }]} /><FaqPageJsonLd items={itProviderFaqs} /><ResourceErrorBoundary><ResourcesClient /></ResourceErrorBoundary></>; }
