import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Niyanta Patoliya" },
      {
        name: "description",
        content: "Start a conversation about product design, brand identity, or collaborations.",
      },
      { property: "og:title", content: "Contact — Niyanta Patoliya" },
      {
        property: "og:description",
        content: "Start a conversation about product design, brand identity, or collaborations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out your name, email, and project details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="font-display text-5xl tracking-tight sm:text-6xl">Let&apos;s work together.</h1>
      <p className="mt-4 text-base text-muted-foreground">
        Share a brief note about your timeline and goals, or email directly at{" "}
        <a href="mailto:hello@niyantapatoliya.com" className="text-primary hover:underline">
          hello@niyantapatoliya.com
        </a>
        .
      </p>

      {submitted ? (
        <div className="mt-10 rounded-lg border border-border bg-secondary/50 p-8">
          <h2 className="font-display text-3xl text-foreground">Thank you, {name.trim()}.</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your inquiry has been noted. I&apos;ll reply to {email.trim()} within two business days.
          </p>
          <button
            type="button"
            onClick={() => {
              setName("");
              setEmail("");
              setMessage("");
              setSubmitted(false);
            }}
            className="mt-6 rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-2 w-full rounded-md border border-input bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-md border border-input bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground">
              Project details
            </label>
            <textarea
              id="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, timeline, and goals..."
              className="mt-2 w-full rounded-md border border-input bg-card px-4 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Send inquiry
          </button>
        </form>
      )}
    </section>
  );
}