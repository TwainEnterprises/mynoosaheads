/**
 * The newsletter band. It says what the email is, and that addresses are not
 * sold. The form is inert until there is a subscribe service behind it.
 */
export function SubscribeBand({
  heading = "One email a month",
  line = "What is on, what changed, and the two or three things worth knowing before you come.",
}: {
  heading?: string;
  line?: string;
}) {
  return (
    <section className="s-band s-shell">
      <div className="s-pair" style={{ alignItems: "center" }}>
        <div>
          <h2 className="s-title">{heading}</h2>
          <p className="s-lede" style={{ marginTop: "0.75rem" }}>{line}</p>
          <form className="s-subscribe">
            <input type="email" placeholder="you@example.com" aria-label="Email address" />
            <button type="button">Subscribe</button>
          </form>
        </div>
        <p className="s-note s-note--plain">
          Written by the people who live here. No list-sharing, no sold addresses.
        </p>
      </div>
    </section>
  );
}
