import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";

export const metadata: Metadata = {
  title: "Things to do",
  description:
    "What people actually do in Noosa: Hastings Street, the river, the hinterland villages and the surf beaches — with the weather and tide cues for each.",
  alternates: { canonical: "/things-to-do" },
  openGraph: {
    title: "Things to do · My Noosa Heads",
    description: "Hastings Street, the river, the villages and the beaches.",
    url: "/things-to-do",
    type: "article",
  },
};

export default function Page() {
  return (
    <CategoryPage
      kicker="What a Tuesday morning looks like"
      title="Things to do"
      lede="The headland walk, a coffee on Hastings Street, the river at slack tide."
      photo={PHOTOS.hastings2}
      crumb="Things to do"
      sections={[
        {
          heading: "Hastings Street",
          paragraphs: [
            "Surf club to the park gate: cafés, shops and the patrolled Main Beach.",
          ],
          photo: PHOTOS.market,
        },
        {
          heading: "The Noosa River",
          paragraphs: [
            "Gympie Terrace, the ferry stop and a flat cycle path to Tewantin.",
          ],
          photo: PHOTOS.tewahant,
        },
        {
          heading: "The hinterland villages",
          paragraphs: [
            "Pomona, Cooran and Kin Kin: a pub, a café, a quiet main street.",
          ],
          photo: PHOTOS.tinbeerwah,
        },
        {
          heading: "The surf beaches",
          paragraphs: [
            "Main Beach and Sunshine Beach are patrolled. The flags are on Beachsafe.",
          ],
          photo: PHOTOS.sunshine,
        },
        {
          heading: "A day on the river",
          paragraphs: [
            "Ferry from Tewantin to Noosa Heads, walk the headland, ferry back.",
          ],
          photo: PHOTOS.riverBoats,
        },
      ]}
      note={{
        title: "Skip the itinerary",
        body: (
          <p>
            One outdoor thing, one slow meal, one walk. Do less, and do it more
            slowly.
          </p>
        ),
      }}
      sources={[
        { label: "Tourism Noosa", href: "https://www.visitnoosa.com.au/" },
        { label: "Noosa Council — About Noosa", href: "https://www.noosa.qld.gov.au/Community/About-Noosa" },
      ]}
    />
  );
}
