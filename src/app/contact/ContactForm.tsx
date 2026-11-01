"use client";

import { useState, type FormEvent } from "react";
import { Icons } from "@/components/ui/Icon";
import { V2Field, V2TextArea, V2TextInput } from "@/components/ui/v2";

/**
 * ContactForm — the client half of /contact.
 *
 * MSN-3101. The v1 page was one big "use client" file, which meant it
 * could not export page metadata and therefore inherited the site-wide
 * canonical "/" instead of "/contact". Splitting the form into its own
 * client component lets the page itself stay a Server Component with
 * correct metadata, while the form keeps exactly the v1 behaviour.
 *
 * Per Tim's directive there is no newsletter field and no email storage.
 * The form is a client-side form that simply opens the user's email
 * client with a pre-filled mailto: link; nothing is captured or stored by
 * MyNoosaHeads.
 */

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = [
      `From: ${name} <${email}>`,
      ``,
      message,
      ``,
      `— — —`,
      `Sent from the MyNoosaHeads contact form.`,
      `This form does not store any data. It opens your email client.`,
    ].join("\n");
    const mailto = `mailto:hello@mynoosaheads.com?subject=${encodeURIComponent(
      subject || "MyNoosaHeads contact"
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <form onSubmit={handleSubmit} className="v2-form" aria-describedby="form-help">
      <p
        id="form-help"
        className="v2-callout"
        style={{ padding: "1.1rem 1.25rem", borderRadius: "var(--v2-radius-sm)" }}
      >
        <strong>Privacy note.</strong> This form does not store any data.
        When you submit, your email client opens with the message pre-filled;
        you decide whether to send it. If you prefer, you can email{" "}
        <a href="mailto:hello@mynoosaheads.com">hello@mynoosaheads.com</a>{" "}
        directly.
      </p>

      <V2Field id="contact-name" label="Your name" required>
        {(props) => (
          <V2TextInput
            {...props}
            value={name}
            onChange={setName}
            autoComplete="name"
          />
        )}
      </V2Field>

      <V2Field id="contact-email" label="Email address" required>
        {(props) => (
          <V2TextInput
            {...props}
            type="email"
            value={email}
            onChange={setEmail}
            autoComplete="email"
          />
        )}
      </V2Field>

      <V2Field id="contact-subject" label="Subject">
        {(props) => (
          <V2TextInput
            {...props}
            value={subject}
            onChange={setSubject}
            placeholder="e.g. Correction to the fishing page"
          />
        )}
      </V2Field>

      <V2Field
        id="contact-message"
        label="Message"
        required
        help="Include the page URL if you’re reporting an error."
      >
        {(props) => (
          <V2TextArea
            {...props}
            rows={8}
            value={message}
            onChange={setMessage}
          />
        )}
      </V2Field>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem" }}>
        <button type="submit" className="v2-btn v2-btn--gold">
          Open email client
          <span className="v2-arrow" aria-hidden="true">
            →
          </span>
        </button>
        <a
          className="v2-btn v2-btn--outline"
          href="mailto:hello@mynoosaheads.com"
        >
          Email direct
          <Icons.External size={14} />
        </a>
      </div>
    </form>
  );
}
