import type { Metadata } from "next";

import { PHOTOS } from "@/data/photo-library";
import { Breadcrumbs, Hero, PhotoGallery, SectionTitle } from "@/components/ui/v3";
import { ContactForm } from "./ContactForm";
import "../../components/ui/v2/v2.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with My Noosa Heads — error reports, broken links, coverage suggestions and affiliation enquiries. The form opens your email client; nothing is stored.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · My Noosa Heads",
    description: "Error reports, broken links and suggestions.",
    url: "/contact",
    type: "article",
  },
};

export default function ContactPage() {
  const hero = PHOTOS.peregianShops;

  return (
    <div className="v3-root">
      <Hero
        variant="short"
        image={{ src: hero.url, alt: hero.caption }}
        priority
        kicker="We reply within a few days"
        title="Get in touch"
        lede="The form opens your email client with a message pre-filled. Nothing is stored."
        credit={
          <>
            {hero.caption} Photo:{" "}
            <a href={hero.commonsPage} target="_blank" rel="noopener noreferrer">
              {hero.author} / Wikimedia Commons
            </a>{" "}
            · {hero.licence}
          </>
        }
      />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <section className="v3-section" id="send-a-message">
        <div className="v3-container">
          <div className="v3-rail v3-rail--feature">
            <div>
              <SectionTitle kicker="Send a message" title="Use the form, or email direct" />
              <div style={{ marginTop: "2rem", maxWidth: "40rem" }}>
                <ContactForm />
              </div>
            </div>

            <aside className="v3-cat__aside">
              <div className="v3-panel">
                <p className="v3-panel__heading">What we’re good at</p>
                <ul className="v3-panel__list">
                  <li className="v3-panel__item">Errors on a page — include the address</li>
                  <li className="v3-panel__item">Outbound links that have broken</li>
                  <li className="v3-panel__item">Suggestions for more of Noosa</li>
                  <li className="v3-panel__item">Enquiries from local operators</li>
                </ul>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Response time</p>
                <p className="v3-panel__item">
                  We aim to reply within three working days.
                </p>
              </div>

              <div className="v3-panel">
                <p className="v3-panel__heading">Urgent safety issues</p>
                <p className="v3-panel__item">
                  We are not an emergency service. For something happening on
                  the beach right now, call{" "}
                  <a className="v3-link" href="tel:000">
                    000
                  </a>
                  .
                </p>
              </div>
            </aside>
          </div>

          <div style={{ marginTop: "3rem" }}>
            <PhotoGallery
              photos={[PHOTOS.market, PHOTOS.hastings, PHOTOS.riverTown]}
              columns={3}
              ratio="photo"
              showCredit
            />
          </div>
        </div>
      </section>
    </div>
  );
}
