"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!email.trim() || !email.includes("@"))
      return setError("Please enter a valid email address.");
    if (message.trim().length < 5)
      return setError("Please write a short message.");
    setError("");
    setSent(true);
  }

  return (
    <main className="pageview">
      <div className="wrap">
        <Link className="backlink" href="/">
          ← Back to recipes
        </Link>
        <h1>Contact Us</h1>
        <p className="updated">
          Recipe ideas, questions, or feedback? We&apos;d love to hear from you.
        </p>

        {sent ? (
          <div className="contact-form">
            <h2 style={{ fontSize: "1.4rem", marginBottom: 8 }}>
              Thanks, {name}!
            </h2>
            <p style={{ color: "var(--ink-soft)", marginBottom: 16 }}>
              Your message has been received. We&apos;ll get back to you soon.
            </p>
            <Link className="btn" href="/">
              Back to recipes
            </Link>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              Your name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex"
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Message
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what recipe you'd like to see next…"
                required
              />
            </label>
            {error && <p className="field-error">{error}</p>}
            <button className="btn" type="submit">
              Send message
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
