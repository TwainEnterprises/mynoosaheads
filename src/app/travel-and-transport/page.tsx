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
      lede="Driving is the easiest way to reach Noosa, but the Bruce Highway shuts in heavy rain and the airport at Maroochydore is the closest commercial option. The ferry connects the river end of town to Tewantin."
      photo={PHOTOS.tewantinMain}
      crumb="Travel & transport"
      standfirst="Once you are here you barely need a car. Hastings Street is walkable, the ferry covers the river, and the bus runs between the villages. Getting here is the longer half of the trip."
      sections={[
        {
          heading: "By car — the Bruce Highway",
          paragraphs: [
            "From Brisbane, Noosa is about 135 kilometres north — roughly an hour and forty-five minutes on a clear M1. From Sydney it is a long day or a flight. From Melbourne, fly or take the rail motor north.",
            "When the Bruce closes for flooding, the Eumundi–Noosa road and the back way through Cooroy are the alternatives. It happens a couple of times a year, so check QLD Traffic before you set off rather than at the border.",
          ],
        },
        {
          heading: "By air — Sunshine Coast Airport",
          paragraphs: [
            "Sunshine Coast Airport sits at Maroochydore, about thirty minutes’ drive south of Noosa Heads. Direct flights run to and from Sydney, Melbourne, Adelaide and, seasonally, Auckland. The airport publishes its own live arrivals.",
          ],
          photo: PHOTOS.peregianShops,
        },
        {
          heading: "By train — limited but workable",
          paragraphs: [
            "The closest stations are Landsborough and Nambour on the Brisbane–Nambour line. From there a bus to Noosa takes roughly an hour and twenty minutes. Most people drive or fly.",
          ],
        },
        {
          heading: "Once you are here — the ferry",
          paragraphs: [
            "The Noosa Ferry runs scheduled services between Noosa Heads, Noosaville and Tewantin, roughly hourly. It is the easiest way to reach the river restaurants without driving, and the timetable is on the operator’s site.",
          ],
          photo: PHOTOS.tewahant,
        },
        {
          heading: "Local buses",
          paragraphs: [
            "Translink routes 620, 622 and 627 cover most of what a visitor needs: Brisbane to Noosa, Nambour to Noosa, and Noosa Heads through Noosa Junction to Noosaville. Timetables are on the Translink site.",
          ],
        },
        {
          heading: "Cycling",
          paragraphs: [
            "Noosa is easy on a bike. The Noosa–Noosaville path runs along the river, flat, about seven kilometres one way. Hastings Street is one-way and signed at 30 km/h. The coastal path towards Peregian is unsealed in places and shared with walkers.",
          ],
          photo: PHOTOS.peregian,
        },
      ]}
      note={{
        title: "Check QLD Traffic before you drive",
        body: (
          <>
            <p>
              The Bruce Highway closes for flooding, crashes and planned works.
              The QLD Traffic site is updated close to real time and is the
              source of truth.{" "}
              <a
                href="https://qldtraffic.qld.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
              >
                QLD Traffic
              </a>
              .
            </p>
          </>
        ),
      }}
      sources={[
        { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
        { label: "Sunshine Coast Airport", href: "https://www.sunshinecoastairport.com.au/" },
        { label: "Noosa Ferry", href: "https://www.noosaferry.com/" },
        { label: "Translink — timetables", href: "https://translink.com.au/" },
        { label: "Transport and Main Roads — road conditions", href: "https://www.qld.gov.au/transport/conditions" },
      ]}
      related={[
        { label: "Plan your trip", href: "/plan", description: "The practical questions before you book." },
        { label: "Surf & weather", href: "/surf-and-weather", description: "Conditions for the drive." },
      ]}
      affiliate={{ category: "transport", heading: "Getting here and around" }}
    />
  );
}
