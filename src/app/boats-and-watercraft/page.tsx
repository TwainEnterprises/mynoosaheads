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
      lede="Crossing the Noosa bar is a forecast-driven decision. Hire and ramps are below; the BOM forecast and the Marine Safety Queensland bulletin are in the sources column."
      photo={PHOTOS.riverTown}
      crumb="Boats & watercraft"
      standfirst="The river is the easy half of boating here. The bar is the part that needs respect, and it is the one decision worth getting right before anything else."
      sections={[
        {
          heading: "Crossing the bar",
          paragraphs: [
            "The Noosa River bar is a trained entrance — it has been dredged and maintained — but it stays shallow and it moves with the swell. The general rule is to cross on slack water or the outgoing tide with a south-east wind under 15 km/h. Crossings are discouraged in southerlies over 20 knots, on a heavy swell, or when MSQ has flagged the bar closed.",
            "If you don’t know the bar, go out with a local operator the first time. The VMR Noosa volunteers on channel 16 are a good fallback for a live reading.",
          ],
          photo: PHOTOS.riverBoats,
        },
        {
          heading: "Public ramps",
          paragraphs: [
            "Noosa Council maintains public ramps at Tewantin (the main one), Noosaville, and a smaller one at Boreen Point. Tewantin is the deepest and the only one with a hardstand; the others are sand ramps that dry out at low tide. All three have trailer parking, and the Tewantin car park fills on weekends in the holidays.",
          ],
        },
        {
          heading: "Hire options",
          paragraphs: [
            "Houseboats hire out of Tewantin and the Noosaville precinct. Self-skippered pontoons go out of Noosaville for the day. Kayaks and paddleboards hire from Noosaville, Main Beach and a few of the quiet corners of the river.",
            "Prices are set by the operator and change with the season. We don’t run a comparison engine — open the operator’s page and book direct.",
          ],
          bullets: [
            "Houseboats, multi-day, based at Tewantin.",
            "The scheduled ferry between Noosa Heads, Noosaville and Tewantin.",
            "Kayak and paddleboard hire along the Noosaville foreshore.",
          ],
        },
        {
          heading: "Safety equipment",
          paragraphs: [
            "Queensland recreational boats have to carry the equipment set out by Transport and Main Roads: lifejackets for everyone on board, a bailer or bilge pump, an anchor with chain and line, a torch or flares, a fire extinguisher on powered vessels, and an EPIRB or PLB for offshore boats. The full schedule is on the TMR site.",
          ],
          photo: PHOTOS.tewantinMain,
        },
      ]}
      note={{
        title: "If in doubt, don’t go out",
        body: (
          <>
            <p>
              The bar is the highest-risk decision you will make on the water
              around Noosa. If the forecast is southerly over 20 knots or the
              swell is over 1.5 metres, defer it. The{" "}
              <a
                href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                target="_blank"
                rel="noopener noreferrer"
              >
                MSQ bar crossings bulletin
              </a>{" "}
              is the authority.
            </p>
          </>
        ),
      }}
      sources={[
        { label: "Marine Safety Queensland — bar crossings", href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions" },
        { label: "Noosa Council — Parks and Facilities", href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parks-and-Facilities" },
        { label: "BOM — Capricornia–Hervey Bay", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
        { label: "Transport and Main Roads — recreational boating", href: "https://www.tmr.qld.gov.au/Maritime/Recreational-boating" },
      ]}
      related={[
        { label: "Surf & weather", href: "/surf-and-weather", description: "The forecast you are boating into." },
        { label: "Fishing reports", href: "/fishing-reports", description: "Tides and the rules." },
      ]}
      affiliate={{ category: "activities", heading: "Hire and tours on the water" }}
    />
  );
}
