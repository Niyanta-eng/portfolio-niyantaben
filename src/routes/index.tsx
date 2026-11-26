import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES, HERO_IMAGE, PROJECTS } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Niyanta Patoliya — Product & Brand Designer" },
      {
        name: "description",
        content: "Selected product design, brand identity, and editorial web work by Niyanta Patoliya.",
      },
      { property: "og:title", content: "Niyanta Patoliya — Product & Brand Designer" },
      {
        property: "og:description",
        content: "Selected product design, brand identity, and editorial web work by Niyanta Patoliya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <section className="relative isolate flex min-h-[78vh] items-end overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Warm architectural design studio desk"
          width={1600}
          height={1024}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="mx-auto w-full max-w-6xl px-6 py-20 text-hero-foreground sm:py-28">
          <p className="text-xs font-medium tracking-[0.2em] uppercase opacity-90">
            Product & Brand Designer
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-6xl leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
            Calm, tactile digital products &amp; identities.
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View selected work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-hero-foreground/40 px-6 py-3 text-sm font-medium text-hero-foreground transition-colors hover:bg-hero-foreground/10"
            >
              Start a project
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Selected Work</h2>
          <Link
            to="/work"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            All projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              to="/work/$slug"
              params={{ slug: project.slug }}
              className="group block"
            >
              <div className="overflow-hidden rounded-lg bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl tracking-tight text-foreground group-hover:text-primary">
                  {project.title}
                </h3>
                <span className="text-xs text-muted-foreground">{project.year}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{project.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/45">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Capabilities</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {CAPABILITIES.map((item) => (
              <div key={item.title} className="border-t border-border pt-6">
                <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl tracking-tight sm:text-6xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 max-w-xl text-base text-muted-foreground">
              Available for select product design and brand identity engagements in 2026.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
