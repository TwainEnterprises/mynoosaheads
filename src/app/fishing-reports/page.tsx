import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";
import { fetchLiveBundle } from "@/lib/live-data";

export const metadata: Metadata = {
  title: "Fishing reports",
  description:
    "Recreational fishing in Noosa: the Queensland rules, the tides at Tewantin, and where to cast.",
  alternates: { canonical: "/fishing-reports" },
  openGraph: {
    title: "Fishing reports · My Noosa Heads",
    description: "Rules, tides and the places worth a cast.",
    url: "/fishing-reports",
    type: "article",
  },
};

export default async function Page() {
  const live = await fetchLiveBundle();

  return (
    <CategoryPage
      kicker="A light spin at first light"
      title="Fishing in Noosa"
      lede="Queensland sets the size and possession limits. The tide decides the window."
      photo={PHOTOS.tewahant}
      crumb="Fishing"
      sections={[
        {
          heading: "What you can take",
          paragraphs: [
            "Size and possession limits are set by the Queensland rules. Screenshot the table.",
          ],
        },
        {
          heading: "Where to fish",
          paragraphs: [
            "Flathead and bream on the river flats, tailor in the gutters on a run-out.",
          ],
          photo: PHOTOS.riverBoats,
        },
        {
          heading: "When to fish",
          paragraphs: [
            "The last two hours of the outgoing tide are the productive window.",
          ],
          photo: PHOTOS.riverTown,
        },
        {
          heading: "Boat fishing",
          paragraphs: [
            "Read the BOM forecast and the MSQ bulletin that morning. The bar moves.",
          ],
          photo: PHOTOS.noosa2008,
        },
      ]}
      note={{
        title: "Why there is no catch feed",
        body: (
          <p>
            A weekly feed of what was caught would be useful. It is not free,
            and we cannot stand one up.
          </p>
        ),
      }}
      sources={[
        { label: "QLD size and possession limits", href: "https://www.qld.gov.au/recreation/activities/boating-fishing/rec-fishing" },
        { label: "BOM — Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
      ]}
      live={live}
    />
  );
}
