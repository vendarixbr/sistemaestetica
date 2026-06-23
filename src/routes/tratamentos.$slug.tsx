import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Heart, Stethoscope, Crown, Zap, Sparkles, Syringe,
  ArrowLeft, ArrowRight, Check, Clock,
} from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { TREATMENTS } from "@/data/treatments";

const WHATSAPP =
  "https://wa.me/5537991731000?text=Ol%C3%A1%20Dra.%20Joelma!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

const ICON_MAP = {
  syringe: Syringe,
  sparkles: Sparkles,
  zap: Zap,
  crown: Crown,
  stethoscope: Stethoscope,
  heart: Heart,
};

export const Route = createFileRoute("/tratamentos/$slug")({
  loader: ({ params }) => {
    const treatment = TREATMENTS.find((t) => t.slug === params.slug);
    if (!treatment) throw notFound();
    return { treatment };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.treatment.seoTitle ?? "Tratamento | Dra. Joelma Amaral" },
      { name: "description", content: loaderData?.treatment.seoDescription ?? "" },
      { property: "og:title", content: loaderData?.treatment.seoTitle ?? "" },
      { property: "og:description", content: loaderData?.treatment.seoDescription ?? "" },
    ],
    links: [{ rel: "canonical", href: `/tratamentos/${loaderData?.treatment.slug}` }],
  }),
  component: TreatmentPage,
});

function TreatmentPage() {
  const { treatment: t } = Route.useLoaderData();
  const Icon = ICON_MAP[t.icon];
  const related = TREATMENTS.filter((x) => x.slug !== t.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-cream/90 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 py-5 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-bronze hover:text-cocoa transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <span className="serif text-bronze text-lg hidden sm:block">Dra. Joelma Amaral</span>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-bronze text-primary-foreground px-4 py-2 text-xs sm:text-sm font-medium hover:bg-cocoa transition-colors"
          >
            Agendar
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-sand py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav className="text-xs tracking-wider uppercase text-bronze/80 mb-4">
              <Link to="/" className="hover:text-cocoa">Início</Link>
              <span className="mx-2">/</span>
              <span>Tratamentos</span>
              <span className="mx-2">/</span>
              <span className="text-cocoa">{t.title}</span>
            </nav>

            <div className="inline-flex items-center gap-3 mb-5">
              <div className="h-12 w-12 rounded-full bg-bronze/15 text-bronze flex items-center justify-center">
                <Icon className="h-5 w-5" strokeWidth={1.4} />
              </div>
              <span className="text-[11px] tracking-[0.3em] uppercase text-bronze">Tratamento</span>
            </div>

            <h1 className="serif text-4xl md:text-6xl text-cocoa text-balance leading-[1.05]">{t.title}</h1>
            <p className="mt-6 text-cocoa/75 text-base md:text-lg leading-relaxed max-w-xl">{t.intro}</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-bronze text-primary-foreground px-7 py-4 text-sm font-medium hover:bg-cocoa transition-colors shadow-soft"
              >
                Agendar Minha Avaliação
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#faq"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-bronze/40 text-bronze px-7 py-4 text-sm font-medium hover:bg-bronze/5 transition-colors"
              >
                Tirar Dúvidas
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift bg-nude">
              <img src={t.img} alt={t.title} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits + How it works */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-[11px] tracking-[0.3em] uppercase text-bronze">Benefícios</span>
            <h2 className="mt-3 serif text-3xl md:text-4xl text-cocoa">O que você ganha com este tratamento</h2>
            <ul className="mt-7 space-y-4">
              {t.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-cocoa/85">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-sand border border-border p-7 md:p-9">
            <span className="text-[11px] tracking-[0.3em] uppercase text-bronze">Como funciona</span>
            <p className="mt-4 text-cocoa/80 leading-relaxed">{t.howItWorks}</p>
            <div className="mt-7 flex items-start gap-3 rounded-2xl bg-cream p-4 border border-border">
              <Clock className="h-5 w-5 text-bronze mt-0.5 shrink-0" strokeWidth={1.5} />
              <div>
                <div className="text-[11px] tracking-wider uppercase text-bronze">Duração do efeito</div>
                <div className="text-sm text-cocoa mt-1">{t.duration}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Indications */}
      <section className="py-16 md:py-24 bg-sand">
        <div className="mx-auto max-w-4xl px-5 lg:px-8 text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-bronze">Indicações</span>
          <h2 className="mt-3 serif text-3xl md:text-4xl text-cocoa">Para quem é indicado</h2>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {t.indications.map((i) => (
              <li key={i} className="flex items-start gap-3 rounded-2xl bg-cream p-4 border border-border">
                <Sparkles className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
                <span className="text-sm text-cocoa/85">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 bg-cream">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div className="text-center">
            <span className="text-[11px] tracking-[0.3em] uppercase text-bronze">Perguntas frequentes</span>
            <h2 className="mt-3 serif text-3xl md:text-4xl text-cocoa">Tirando suas dúvidas</h2>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {t.faq.map((f, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-border">
                <AccordionTrigger className="serif text-lg text-cocoa hover:no-underline text-left">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-cocoa/75 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-cream"
        style={{ backgroundImage: "linear-gradient(135deg, oklch(0.38 0.05 55) 0%, oklch(0.28 0.04 55) 100%)" }}
      >
        <div className="mx-auto max-w-3xl text-center px-5">
          <h2 className="serif text-3xl md:text-5xl text-balance">
            Pronta para conhecer {t.title}{" "}
            <span className="italic text-champagne">na prática</span>?
          </h2>
          <p className="mt-5 text-cream/75 max-w-xl mx-auto">
            Agende uma avaliação personalizada com a Dra. Joelma e descubra se este tratamento é o ideal para você.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-cream text-bronze px-8 py-4 text-sm font-medium hover:bg-champagne hover:text-cream transition-colors shadow-soft"
          >
            Agendar pelo WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <h2 className="serif text-2xl md:text-3xl text-cocoa text-center">Outros tratamentos</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => {
              const RIcon = ICON_MAP[r.icon];
              return (
                <Link
                  key={r.slug}
                  to="/tratamentos/$slug"
                  params={{ slug: r.slug }}
                  className="group rounded-3xl overflow-hidden bg-sand border border-border hover:shadow-lift transition-all hover:-translate-y-1"
                >
                  <div className="aspect-[5/4] overflow-hidden bg-nude">
                    <img
                      src={r.img}
                      alt={r.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-bronze/10 text-bronze flex items-center justify-center">
                        <RIcon className="h-4 w-4" strokeWidth={1.4} />
                      </div>
                      <h3 className="serif text-lg text-cocoa">{r.title}</h3>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cocoa text-cream/70 py-8">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs tracking-wider">
          <span>© {new Date().getFullYear()} Dra. Joelma Amaral — CRM 57409 MG</span>
          <Link to="/politica-de-privacidade" className="text-champagne/80 hover:text-champagne">
            Política de Privacidade
          </Link>
        </div>
      </footer>
    </div>
  );
}
