import { createFileRoute, Link } from "@tanstack/react-router";
import { PROJECTS } from "@/data/portfolio";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Niyanta Patoliya" },
      {
        name: "description",
        content: "Case studies in product design, brand identity, and editorial web experiences.",
      },
      { property: "og:title", content: "Work — Niyanta Patoliya" },
      {
        property: "og:description",
        content: "Case studies in product design, brand identity, and editorial web experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <h1 className="font-display text-5xl tracking-tight sm:text-6xl">Selected Work</h1>
      <p className="mt-4 max-w-2xl text-base text-muted-foreground">
        A curated archive of digital products, visual identities, and editorial websites.
      </p>

      <div className="mt-14 grid gap-12 md:grid-cols-2">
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
              <h2 className="font-display text-3xl tracking-tight text-foreground group-hover:text-primary">
                {project.title}
              </h2>
              <span className="text-xs text-muted-foreground">
                {project.category} · {project.year}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}