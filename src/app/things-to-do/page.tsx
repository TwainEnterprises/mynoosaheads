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
      lede="The brochure leads with whale-watching and jet-skis. We organise the day around what people who live here actually do: the headland walk, a coffee on Hastings Street, the river at slack tide, and an unhurried dinner."
      photo={PHOTOS.hastings2}
      crumb="Things to do"
      standfirst="You can fill a week here without booking anything. The beach, the headland, the river and the hills each suit a different kind of day, and the wind usually decides which one you get."
      sections={[
        {
          heading: "Hastings Street",
          paragraphs: [
            "Hastings Street runs from the surf club up to the headland, with cafés, restaurants, boutiques and the national park entrance at the top end. Walk it once slowly and you will come back for meals.",
            "The patrolled Main Beach sits at the bottom of the street. The flags move with the conditions, so check Beachsafe for the current patrol hours before you set up.",
          ],
          bullets: [
            "An easy lunch without a booking, if you are happy to wait for a table.",
            "A sit-down dinner on the river end — book ahead in the holidays.",
            "The shops, if you need a hat, a board or a birthday present.",
          ],
          photo: PHOTOS.market,
        },
        {
          heading: "The Noosa River",
          paragraphs: [
            "Gympie Terrace runs along the Noosaville foreshore: restaurants, paddleboard hire, the ferry stop, and a flat cycle path all the way to Tewantin. The river is the calmer alternative when the surf beaches are blown out.",
            "The river is a declared fish habitat area, so small fish are protected and the rules differ from the open coast. Read the Queensland recreational fishing rules before you cast.",
          ],
          photo: PHOTOS.tewahant,
        },
        {
          heading: "The hinterland villages",
          paragraphs: [
            "Pomona, Cooran and Kin Kin sit about twenty-five to thirty minutes west of Noosa Heads. Each has a pub, a café or two and a quiet main street. Pomona hosts the country music festival and the Mount Cooroora climb — ask locally before you go, because the climb is seasonal.",
            "The hills are where to go when the coast is under a southerly. Cooler, calmer, and the kitchens out there have become destinations in their own right.",
          ],
          photo: PHOTOS.tinbeerwah,
        },
        {
          heading: "The surf beaches",
          paragraphs: [
            "Main Beach is the patrolled beach at the bottom of Hastings Street. Sunshine Beach is the patrolled beach two minutes’ drive south. Peregian and Marcus continue the run. Each has its own surf club, and the flags are on Beachsafe.",
            "Beginner lessons run out of Main Beach and Sunshine Beach through a handful of long-established surf schools. The surf clubs run Nippers for under-fourteens through summer; sign-up is usually in early September.",
          ],
          photo: PHOTOS.sunshine,
        },
        {
          heading: "A day on the river",
          paragraphs: [
            "Start at Tewantin, take the ferry downstream to Noosa Heads, walk the headland, and ferry back. The service runs roughly hourly; check the timetable on the Noosa Ferry site. Allow a full day if you are stopping at Noosaville for lunch on the way home.",
          ],
        },
      ]}
      note={{
        title: "Skip the itinerary",
        body: (
          <p>
            Noosa does not need twelve activities to be enjoyed. Most people’s
            favourite days here are one outdoor thing, one slow meal and one walk.
            Do less, and do it more slowly.
          </p>
        ),
      }}
      sources={[
        { label: "Tourism Noosa", href: "https://www.visitnoosa.com.au/" },
        { label: "Noosa Council — About Noosa", href: "https://www.noosa.qld.gov.au/Community/About-Noosa" },
        { label: "Visit Sunshine Coast", href: "https://www.visitsunshinecoast.com/" },
      ]}
      related={[
        { label: "Surf & weather", href: "/surf-and-weather", description: "Read the wind before you pick the river or the beach." },
        { label: "Boats & watercraft", href: "/boats-and-watercraft", description: "Ramps, hire and the bar." },
        { label: "Noosa National Park", href: "/noosa-national-park", description: "The headland walk." },
      ]}
    />
  );
}
