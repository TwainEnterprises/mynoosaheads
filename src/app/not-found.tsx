import { CTAButton } from "@/components/ui/v3";

/**
 * 404. Rendered inside the root layout, so the chrome is already loaded.
 */
export default function NotFound() {
  return (
    <div className="v3-root">
      <section className="v3-error">
        <div className="v3-error__inner">
          <p className="v3-eyebrow">404</p>
          <h1 className="v3-display-lg">We can’t find that page</h1>
          <p className="v3-lede">
            The page you were after doesn’t exist, or it has moved. Start from
            the front page, or go straight to today’s conditions.
          </p>
          <div className="v3-error__actions">
            <CTAButton href="/" variant="primary">
              Back to home
            </CTAButton>
            <CTAButton href="/surf-and-weather" variant="outline">
              Today’s surf &amp; weather
            </CTAButton>
            <CTAButton href="/contact" variant="outline">
              Report a broken link
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
