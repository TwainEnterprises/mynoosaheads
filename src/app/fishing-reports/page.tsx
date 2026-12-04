import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";
import { fetchLiveBundle } from "@/lib/live-data";

export const metadata: Metadata = {
  title: "Fishing reports",
  description:
    "Recreational fishing in Noosa: the Queensland rules, the tides at Tewantin, where to cast, and the public sources worth reading before you go.",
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
      lede="Recreational fishing in Queensland runs on size and possession limits set by the Department of Primary Industries. The tide at Tewantin and the sun and moon figures below help you pick a window. The rest is up to you, and the fish."
      photo={PHOTOS.tewahant}
      crumb="Fishing"
      standfirst="We don’t run a catch feed. What we can give you is the rules, the tides and the places — all public, all free, and all easy to get wrong if you skip them."
      sections={[
        {
          heading: "What you can take",
          paragraphs: [
            "The Queensland recreational fishing rules set out size limits, possession limits and closed seasons for each species. The common Noosa targets — bream, flathead, whiting, dart and tailor — are well covered in the tables. Mud crabs and sand crabs have rules of their own.",
            "If it is your first trip, screenshot the table for the species you are chasing. Infringement notices are issued on the spot.",
          ],
        },
        {
          heading: "Where to fish",
          paragraphs: [
            "The river is the easiest access: flathead and bream along the sand flats, whiting on the grass beds, and the occasional threadfin salmon in the deeper holes. The river mouth is closed to net fishing; line fishing is fine.",
            "Off the surf beaches, tailor and dart work the gutters on a run-out tide, and bream turn up around the rock walls at first light. The rocks at the headland are technical — stay off the wet ones and keep an eye on the swell.",
          ],
          photo: PHOTOS.riverBoats,
        },
        {
          heading: "When to fish",
          paragraphs: [
            "The old saying is that the change of the tide is the bite. On the Noosa River the last two hours of the outgoing tide and the first two of the incoming tend to be the productive windows. Treat the sun and moon figures as a tiebreaker rather than a promise.",
          ],
        },
        {
          heading: "Boat fishing",
          paragraphs: [
            "If you are heading outside the bar, read the BOM forecast and the Marine Safety Queensland bulletin that morning. The bar is shallow and it moves. If you don’t know it well, go with a local for the first crossing.",
          ],
        },
        {
          heading: "What this page doesn’t do",
          paragraphs: [
            "There is no live species-and-bite-rate feed here. Catch data sits behind subscription services and we don’t buy it. The rules and the tides are the part that actually decides whether you go home with fish, and both are free.",
          ],
        },
      ]}
      note={{
        title: "Why there is no catch feed",
        body: (
          <p>
            A weekly feed of what was caught and where would be useful. It is
            not free, and it is not something we can stand up. If a public source
            appears, we will use it.
          </p>
        ),
      }}
      sources={[
        { label: "QLD recreational fishing rules", href: "https://www.qld.gov.au/recreation/activities/boating-fishing" },
        { label: "QLD size and possession limits", href: "https://www.qld.gov.au/recreation/activities/boating-fishing/rec-fishing" },
        { label: "BOM — Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
      ]}
      related={[
        { label: "Surf & weather", href: "/surf-and-weather", description: "The marine forecast for the bar." },
        { label: "Boats & watercraft", href: "/boats-and-watercraft", description: "Ramps and bar crossings." },
      ]}
      live={live}
    />
  );
}
