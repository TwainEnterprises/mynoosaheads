import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";

export const metadata: Metadata = {
  title: "Travel & transport",
  description:
    "Getting to and around Noosa: Bruce Highway conditions, Sunshine Coast Airport, the Noosa Ferry, the local buses and the cycle paths.",
  alternates: { canonical: "/travel-and-transport" },
  openGraph: {
    title: "Travel & transport · My Noosa Heads",
    description: "How to get here, and how to get around once you arrive.",
    url: "/travel-and-transport",
    type: "article",
  },
};

export default function Page() {
  return (
    <CategoryPage
      kicker="Leave at first light, arrive at low tide"
      title="Travel & transport"
      lede="Driving is the easiest way in, but the Bruce Highway shuts in heavy rain."
      photo={PHOTOS.tewantinMain}
      crumb="Travel & transport"
      sections={[
        {
          heading: "By car — the Bruce Highway",
          paragraphs: [
            "About 135 kilometres from Brisbane. Check QLD Traffic before you set off.",
          ],
        },
        {
          heading: "By air — Sunshine Coast Airport",
          paragraphs: [
            "Maroochydore, thirty minutes south, publishing its own live arrivals.",
          ],
          photo: PHOTOS.peregianShops,
        },
        {
          heading: "By train",
          paragraphs: [
            "Landsborough or Nambour, then a bus of about an hour and twenty.",
          ],
        },
        {
          heading: "The ferry",
          paragraphs: [
            "Noosa Heads, Noosaville and Tewantin, roughly hourly.",
          ],
          photo: PHOTOS.tewahant,
        },
        {
          heading: "Local buses",
          paragraphs: [
            "Translink 620, 622 and 627 cover most of what a visitor needs.",
          ],
        },
        {
          heading: "Cycling",
          paragraphs: [
            "The Noosa–Noosaville path is flat and about seven kilometres.",
          ],
          photo: PHOTOS.peregian,
        },
      ]}
      sources={[
        { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
        { label: "Sunshine Coast Airport", href: "https://www.sunshinecoastairport.com.au/" },
        { label: "Noosa Ferry", href: "https://www.noosaferry.com/" },
      ]}
      affiliate={{ category: "transport", heading: "Getting here and around" }}
    />
  );
}
