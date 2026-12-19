"use client";

import { useState } from "react";
import Link from "next/link";
import { getSupabaseClient } from "@/lib/supabase";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName) return setError("Please enter your name.");
    if (!/.+@.+\..+/.test(cleanEmail))
      return setError("Please enter a valid email address.");
    if (cleanMsg.length < 10)
      return setError("Please write a message (at least 10 characters).");

    setError("");
    setSending(true);
    try {
      const sb = getSupabaseClient();
      const { error: dbErr } = await sb.from("contact_messages").insert({
        site: "tasty-plate",
        name: cleanName.slice(0, 100),
        email: cleanEmail.slice(0, 200),
        message: cleanMsg.slice(0, 4000),
        status: "new",
      });
      if (dbErr) {
        setError("Could not send your message right now. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSending(false);
    }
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
            <button className="btn" type="submit" disabled={sending}>
              {sending ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
