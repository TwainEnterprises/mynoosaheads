import type { Metadata } from "next";

import { CategoryPage } from "@/components/CategoryPage";
import { PHOTOS } from "@/data/photo-library";

export const metadata: Metadata = {
  title: "Noosa National Park",
  description:
    "The coastal walk from the surf club to Alexandria Bay, the quieter inland tracks, and the alerts worth checking before you go.",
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
      lede="The coastal walk is the headline; the inland tracks are quieter and just as good."
      photo={PHOTOS.walkway}
      crumb="Noosa National Park"
      sections={[
        {
          heading: "The coastal walk",
          paragraphs: [
            "Surf club to Alexandria Bay, 5.3 kilometres one way. Toilets at the surf club end only.",
          ],
          photo: PHOTOS.hellsGate,
        },
        {
          heading: "Tanglewood track",
          paragraphs: [
            "The shaded inland alternative, about three kilometres each way.",
          ],
          photo: PHOTOS.parkWalk,
        },
        {
          heading: "Palm Grove circuit",
          paragraphs: [
            "A flat one-kilometre loop through a remnant piccabeen palm grove.",
          ],
          photo: PHOTOS.alexandriaBay,
        },
        {
          heading: "Wildlife to look for",
          paragraphs: [
            "Koalas in the tallowwoods — one on the ground is usually in trouble.",
          ],
          photo: PHOTOS.wildCoast,
        },
        {
          heading: "Alerts — check before you go",
          paragraphs: [
            "The QPWS alerts page lists every current closure. Check it that morning.",
          ],
          photo: PHOTOS.headlandView,
        },
      ]}
      note={{
        title: "Country and care",
        body: (
          <p>
            Jinibara and Kabi Kabi country. There are no bins and no dogs in the
            park — pack out what you bring.{" "}
            <a
              href="https://parks.qld.gov.au/find-a-park/national-parks/noosa-national-park"
              target="_blank"
              rel="noopener noreferrer"
            >
              QPWS has the full rules
            </a>
            .
          </p>
        ),
      }}
      sources={[
        { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/find-a-park/national-parks/noosa-national-park" },
        { label: "QPWS park alerts", href: "https://parks.qld.gov.au/park-alerts" },
      ]}
    />
  );
}
