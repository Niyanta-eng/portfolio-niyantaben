import { createFileRoute } from "@tanstack/react-router";
import { Github, Mail, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";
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
      { property: "og:description", content: "Email, GitHub, and recruiter FAQ for a Junior Cloud Engineer in Germany." },
    ],
  }),
  component: Contact,
});

const fieldClass =
  "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary";

function Contact() {
  const { t } = usePrefs();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          subject: String(data.get("subject") ?? ""),
          message: String(data.get("message") ?? ""),
        }),
      });
      setSent(res.ok);
      setFailed(!res.ok);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <SectionHeading index="01" title={t(UI.contactTitle)} />
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold">{t(UI.profileDetails)}</h3>
          <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Mail className="h-4 w-4 text-primary" /> {PROFILE.email}
          </a>
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" /> {PROFILE.location}
          </p>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground">
            <Github className="h-4 w-4 text-primary" /> github.com/Niyanta-cloud
          </a>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold">{t(UI.sendMessage)}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm">
              <span>{t(UI.name)} *</span>
              <input name="name" required className={fieldClass} />
            </label>
            <label className="space-y-1.5 text-sm">
              <span>{t(UI.email)} *</span>
              <input name="email" type="email" required className={fieldClass} />
            </label>
          </div>
          <label className="block space-y-1.5 text-sm">
            <span>{t(UI.subject)} *</span>
            <input name="subject" required className={fieldClass} />
          </label>
          <label className="block space-y-1.5 text-sm">
            <span>{t(UI.message)} *</span>
            <textarea name="message" required rows={5} className={fieldClass} />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {busy ? t(UI.sending) : t(UI.send)}
          </button>
          {sent && <p className="text-sm text-success">{t(UI.sentNote)}</p>}
          {failed && <p className="text-sm text-destructive">{t(UI.sendError)}</p>}
        </form>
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
