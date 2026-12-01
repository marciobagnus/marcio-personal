import type { Metadata } from "next";
import { PrivacyContent } from "@/components/privacy-content";
import { siteUrl, absoluteUrl } from "@/lib/site";
import { es } from "@/content/i18n/es";
export const metadata: Metadata = {
  title: { absolute: es.seo.privacyTitle },
  description: es.seo.privacyDescription,
  openGraph: {
    title: es.seo.privacyTitle,
    description: es.seo.privacyDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: es.seo.privacyTitle,
    description: es.seo.privacyDescription,
  },
  ...(siteUrl ? { alternates: { canonical: absoluteUrl("/privacidad") } } : {}),
};
export default function Privacy() {
  return <PrivacyContent />;
}
