import { Metadata } from "next";

export const metadata: Metadata = {
  openGraph: { title: "Frequently Asked Questions | Visabildio Support", description: "Find answers to common questions about passport and visa photo requirements, biometric compliance, payment, and privacy.", url: "https://visabildio.de/faq", siteName: "Visabildio", type: "website", images: ["https://visabildio.de/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Frequently Asked Questions | Visabildio Support", description: "Find answers to common questions about passport and visa photo requirements, biometric compliance, payment, and privacy.", images: ["https://visabildio.de/opengraph-image"] },
  title: "Frequently Asked Questions | Visabildio Support",
  description: "Find answers to common questions about passport and visa photo requirements, biometric compliance, payment, and privacy.",
  alternates: {
    canonical: "https://visabildio.de/faq",
    languages: {
      en: "https://visabildio.de/faq",
      "x-default": "https://visabildio.de/faq",
    },
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
