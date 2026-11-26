import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) {
      throw notFound();
    }
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Niyanta Patoliya` : "Project — Niyanta Patoliya" },
      {
        name: "description",
        content: loaderData?.summary ?? "Case study by Niyanta Patoliya.",
      },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.title} — Niyanta Patoliya` : "Project — Niyanta Patoliya",
      },
      {
        property: "og:description",
        content: loaderData?.summary ?? "Case study by Niyanta Patoliya.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <Link
        to="/work"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to work
      </Link>

      <header className="mt-8">
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-3 font-display text-5xl tracking-tight sm:text-6xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{project.summary}</p>
      </header>

      <div className="mt-10 overflow-hidden rounded-lg bg-muted">
        <img
          src={project.image}
          alt={project.title}
          width={1280}
          height={960}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <dl className="mt-10 grid gap-6 border-y border-border py-8 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Client</dt>
          <dd className="mt-1 font-medium text-foreground">{project.client}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Role</dt>
          <dd className="mt-1 font-medium text-foreground">{project.role}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Deliverables</dt>
          <dd className="mt-1 font-medium text-foreground">{project.deliverables.join(", ")}</dd>
        </div>
      </dl>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl tracking-tight">Overview</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{project.overview}</p>
        </div>
        <div>
          <h2 className="font-display text-3xl tracking-tight">Outcome</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{project.outcome}</p>
        </div>
      </div>

      {nextProject && (
        <div className="mt-16 border-t border-border pt-10">
          <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Next Project</p>
          <Link
            to="/work/$slug"
            params={{ slug: nextProject.slug }}
            className="mt-2 inline-flex items-center gap-2 font-display text-3xl text-foreground transition-colors hover:text-primary sm:text-4xl"
          >
            {nextProject.title}
            <ArrowUpRight className="h-6 w-6" />
          </Link>
        </div>
      )}
    </article>
  );
}