import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";

export const metadata: Metadata = {
  title: "Boats & watercraft",
  description:
    "Boat hire, public ramps and the Noosa River bar crossing rules. Marine Safety Queensland is the authority on bar conditions.",
  alternates: { canonical: "/boats-and-watercraft" },
  openGraph: {
    title: "Boats & watercraft · My Noosa Heads",
    description: "Hire, ramps and the bar.",
    url: "/boats-and-watercraft",
    type: "article",
  },
};

export default function Page() {
  return (
    <CategoryPage
      kicker="Slack water, light wind, outgoing tide"
      title="Boats & watercraft"
      lede="Crossing the Noosa bar is a forecast-driven decision, not a routine one."
      photo={PHOTOS.riverTown}
      crumb="Boats & watercraft"
      sections={[
        {
          heading: "Crossing the bar",
          paragraphs: [
            "Slack water or the outgoing tide, with a south-east wind under 15 km/h.",
          ],
          photo: PHOTOS.riverBoats,
        },
        {
          heading: "Public ramps",
          paragraphs: [
            "Tewantin is the deep one. Noosaville and Boreen Point are sand ramps.",
          ],
        },
        {
          heading: "Hire options",
          paragraphs: [
            "Houseboats from Tewantin; kayaks and boards along the Noosaville foreshore.",
          ],
        },
        {
          heading: "Safety equipment",
          paragraphs: [
            "Lifejackets, bailer, anchor, flares, extinguisher, and an EPIRB offshore.",
          ],
          photo: PHOTOS.tewantinMain,
        },
      ]}
      note={{
        title: "If in doubt, don’t go out",
        body: (
          <p>
            Southerly over 20 knots, or swell over 1.5 metres: defer it. The{" "}
            <a
              href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
              target="_blank"
              rel="noopener noreferrer"
            >
              MSQ bulletin
            </a>{" "}
            is the authority.
          </p>
        ),
      }}
      sources={[
        { label: "Marine Safety Queensland — bar crossings", href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions" },
        { label: "Noosa Council — Parks and Facilities", href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parks-and-Facilities" },
      ]}
      affiliate={{ category: "activities", heading: "Hire and tours on the water" }}
    />
  );
}
