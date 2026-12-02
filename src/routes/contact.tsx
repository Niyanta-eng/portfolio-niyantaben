import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { FAQ, PROFILE, UI } from "@/data/profile";
import { usePrefs } from "@/lib/i18n";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Niyantaben Patoliya" },
      {
        name: "description",
        content: "Get in touch with Niyantaben Patoliya, Junior Cloud Engineer based in Pegnitz, Germany. Open to remote, hybrid, and on-site roles.",
      },
      { property: "og:title", content: "Contact Niyantaben Patoliya" },
      { property: "og:description", content: "Email, GitHub, LinkedIn, and recruiter FAQ for a Junior Cloud Engineer in Germany." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { t } = usePrefs();

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <SectionHeading index="01" title={t(UI.contactTitle)} />
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-semibold">{t(UI.profileDetails)}</h3>
        <div className="mt-4 space-y-4">
          <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Mail className="h-4 w-4 text-primary" /> {PROFILE.email}
          </a>
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" /> {PROFILE.location}
          </p>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Github className="h-4 w-4 text-primary" /> github.com/Niyanta-cloud
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Linkedin className="h-4 w-4 text-primary" /> linkedin.com/in/niyantaben-patoliya
          </a>
        </div>
      </div>

      <section className="mt-20">
        <SectionHeading index="02" title={t(UI.faq)} />
        <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-6">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q.en} value={`q${i}`} className="last:border-b-0">
              <AccordionTrigger className="text-left">{t(f.q)}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{t(f.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
