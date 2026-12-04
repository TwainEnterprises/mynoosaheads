import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";

export const metadata: Metadata = {
  title: "Noosa National Park",
  description:
    "The coastal walk from the surf club to Alexandria Bay, the quieter inland tracks, the wildlife, and the alerts worth checking before you go.",
  alternates: { canonical: "/noosa-national-park" },
  openGraph: {
    title: "Noosa National Park · My Noosa Heads",
    description: "Tracks, wildlife and current alerts.",
    url: "/noosa-national-park",
    type: "article",
  },
};

export default function Page() {
  return (
    <CategoryPage
      kicker="Four thousand hectares on the point"
      title="Noosa National Park"
      lede="Wallum heath, eucalypt forest and rocky headland between Noosa Heads and Peregian Beach. The coastal walk is the headline; the inland tracks are quieter and just as good."
      photo={PHOTOS.walkway}
      crumb="Noosa National Park"
      standfirst="The park starts where Hastings Street ends. You can walk out along the headland and be back in town for lunch, or take the inland tracks through the blackbutt and tallowwood and not see another person for an hour."
      sections={[
        {
          heading: "The coastal walk",
          paragraphs: [
            "The Noosa Headland section runs from the surf club to Alexandria Bay, about 5.3 kilometres one way, with a further stretch on to Sunshine Beach if you want the full 10.8-kilometre return. It is a Class 2 track — formed, but uneven, with steps and short climbs. The granite headlands, the surf below and the regular koala sightings make it one of the most walked short tracks on the Sunshine Coast.",
            "Start early. By nine in summer the exposed sections are hot and the car park at the end of Park Road is full. There are toilets at the surf club end only, so plan for that before you set off.",
          ],
          photo: PHOTOS.hellsGate,
        },
        {
          heading: "Tanglewood track",
          paragraphs: [
            "Tanglewood is the quieter inland alternative. It enters the park from the west, off the Cooroy–Noosa Road, and winds through blackbutt and tallowwood forest to rejoin the coastal walk near Hell’s Gate. About three kilometres each way, mostly shaded, and a good place to look for koalas and glossy black-cockatoos.",
            "Glossy black-cockatoos feed on casuarina seeds through here. They are larger than a sulphur-crested cockatoo, and the males carry a red panel in the tail that is hard to miss once you know to look for it.",
          ],
        },
        {
          heading: "Palm Grove circuit",
          paragraphs: [
            "A one-kilometre loop through a remnant piccabeen palm grove near the day-use area. The track is flat and wheelchair-accessible in dry weather. The palms reach thirty metres and the understorey is dense, so go early or late if you want to hear the lyrebirds.",
          ],
          photo: PHOTOS.alexandriaBay,
        },
        {
          heading: "Wildlife to look for",
          paragraphs: [
            "Koalas are the headline, particularly in the tallowwoods along the coastal walk between Noosa Head and Dolphin Point. If you see a koala on the ground, leave it alone and report it to QPWS — a koala on the ground is usually in trouble.",
            "Also in the park: eastern grey kangaroos, lace monitors up to two metres long, land mullet, scrub turkeys and the occasional echidna. Whales pass north from June to August and south from September to November, and the headlands are an easy place to watch from.",
          ],
          photo: PHOTOS.wildCoast,
        },
        {
          heading: "Alerts — check before you go",
          paragraphs: [
            "The park closes from time to time: high fire danger, a washed-out track, wildlife management, cultural work. The QPWS alerts page lists every current closure in plain language. Check it on the morning of your visit rather than the night before.",
          ],
        },
      ]}
      note={{
        title: "Cultural and conservation notice",
        body: (
          <>
            <p>
              Noosa National Park sits on Jinibara and Kabi Kabi (Gubbi Gubbi)
              country. Leave the forest as you found it — there are no bins in the
              park, so pack out what you bring in. Dogs are not permitted anywhere
              in the park, on-lead or off. The{" "}
              <a
                href="https://parks.qld.gov.au/find-a-park/national-parks/noosa-national-park"
                target="_blank"
                rel="noopener noreferrer"
              >
                QPWS page for the park
              </a>{" "}
              has the full rules.
            </p>
          </>
        ),
      }}
      sources={[
        { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/find-a-park/national-parks/noosa-national-park" },
        { label: "QPWS park alerts", href: "https://parks.qld.gov.au/park-alerts" },
        { label: "QPWS day-use areas — Noosa", href: "https://parks.qld.gov.au/find-a-park/national-parks/noosa-national-park/day-use-areas" },
        { label: "QLD wildlife — koala conservation", href: "https://parks.qld.gov.au/koala" },
      ]}
      related={[
        { label: "Surf & weather", href: "/surf-and-weather", description: "What the headland is doing before you walk it." },
        { label: "Things to do", href: "/things-to-do", description: "The rest of the shire, coast to hinterland." },
        { label: "Webcams", href: "/webcams", description: "Check the point before you leave the house." },
      ]}
    />
  );
}
