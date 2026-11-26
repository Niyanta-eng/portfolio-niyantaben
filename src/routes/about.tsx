import { createFileRoute, Link } from "@tanstack/react-router";
import { CAPABILITIES, EXPERIENCE } from "@/data/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Niyanta Patoliya" },
      {
        name: "description",
        content: "Background, design philosophy, and experience of Niyanta Patoliya.",
      },
      { property: "og:title", content: "About — Niyanta Patoliya" },
      {
        property: "og:description",
        content: "Background, design philosophy, and experience of Niyanta Patoliya.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <h1 className="font-display text-5xl tracking-tight sm:text-6xl">
        Designing with clarity, restraint, and craft.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        I&apos;m Niyanta Patoliya, an independent product and brand designer partnering with
        founders, studios, and cultural institutions to build thoughtful digital products and
        lasting visual identities.
      </p>

      <section className="mt-16 border-t border-border pt-12">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Experience</h2>
        <div className="mt-8 divide-y divide-border">
          {EXPERIENCE.map((item) => (
            <div
              key={item.period}
              className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
            >
              <div>
                <p className="font-medium text-foreground">{item.role}</p>
                <p className="text-sm text-muted-foreground">{item.place}</p>
              </div>
              <span className="text-sm text-muted-foreground">{item.period}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-border pt-12">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Focus Areas</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <div key={item.title}>
              <h3 className="font-medium text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16 border-t border-border pt-10">
        <Link
          to="/contact"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}