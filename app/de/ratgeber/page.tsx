import GermanGuidesHubPage, { metadata as hubMetadata } from "../guides/page";

export const metadata = {
  ...hubMetadata,
  alternates: {
    canonical: "https://visabildio.de/de/ratgeber",
    languages: {
      de: "https://visabildio.de/de/ratgeber",
    },
  },
};

export default function RatgeberPage() {
  return <GermanGuidesHubPage />;
}
