"use client";

import { useState, type FormEvent } from "react";

import { SITE } from "@/data/site";

/**
 * The contact form.
 *
 * Four fields: name, email, what it is about, and the message. No phone
 * field, no address field, no newsletter field. Nothing is stored: submitting
 * opens the reader's own email client with the message pre-filled, and the
 * reader decides whether to send it.
 */

const INPUT = {
  width: "100%",
  padding: "12px",
  border: "1px solid var(--v4-rule)",
  borderRadius: 0,
  backgroundColor: "var(--v4-surface)",
  color: "var(--v4-ink)",
} as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = [
      `From: ${name} <${email}>`,
      "",
      message,
      "",
      "— — —",
      "Sent from the My Noosa Heads contact form.",
      "This form stores nothing. It opens your email client.",
    ].join("\n");
    const subject = about || "My Noosa Heads contact";
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={handleSubmit} className="stack-16" aria-describedby="contact-form-note">
      <p id="contact-form-note" className="type-b3">
        This form stores nothing. When you submit, your email client opens with the message
        pre-filled, and you decide whether to send it.
      </p>

      <div className="stack-8">
        <label className="type-l1" htmlFor="contact-name">
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          style={INPUT}
        />
      </div>

      <div className="stack-8">
        <label className="type-l1" htmlFor="contact-email">
          Email address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          style={INPUT}
        />
      </div>

      <div className="stack-8">
        <label className="type-l1" htmlFor="contact-about">
          What it is about
        </label>
        <input
          id="contact-about"
          name="about"
          type="text"
          value={about}
          onChange={(event) => setAbout(event.target.value)}
          placeholder="A correction, a question, a complaint"
          style={INPUT}
        />
      </div>

      <div className="stack-8">
        <label className="type-l1" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={8}
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          style={INPUT}
        />
      </div>

      <button type="submit" className="button button--primary">
        Open your email client
      </button>
    </form>
  );
}
