import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  Award,
  Users,
  ArrowRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getTheme } from "@/lib/themes";
import type { LandingCopy, LandingImages } from "@/lib/types";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

interface LandingTemplateProps {
  copy: LandingCopy;
  images: LandingImages;
  theme: string | null | undefined;
}

export function LandingTemplate({ copy, images, theme }: LandingTemplateProps) {
  const t = getTheme(theme);

  const cssVars = {
    "--lt-bg": t.bg,
    "--lt-surface": t.surface,
    "--lt-card": t.cardBg,
    "--lt-primary": t.primary,
    "--lt-accent": t.accent,
    "--lt-text": t.text,
    "--lt-muted": t.textMuted,
    "--lt-border": t.border,
    "--lt-hero-bg": t.heroBg,
    "--lt-btn-text": t.btnText,
  } as React.CSSProperties;

  return (
    <div style={{ ...cssVars, backgroundColor: t.bg, color: t.text, fontFamily: "Inter, sans-serif" }}>
      <LandingNavbar copy={copy} images={images} />
      <main>
        <HeroSection copy={copy} images={images} />
        <DifferentialsSection copy={copy} />
        <AboutSection copy={copy} images={images} />
        <ServicesSection copy={copy} />
        <TestimonialsSection copy={copy} />
        <FaqSection copy={copy} />
        <LocationSection copy={copy} />
        <ContactSection copy={copy} />
      </main>
      <LandingFooter copy={copy} />
      <WhatsAppFloat whatsapp={copy.contact.whatsapp} />
    </div>
  );
}

// ── Navbar ──────────────────────────────────────────────────────

function LandingNavbar({ copy }: { copy: LandingCopy; images: LandingImages }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "FAQ", href: "#faq" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header
      style={{
        backgroundColor: scrolled ? "var(--lt-surface)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--lt-border)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : undefined,
      }}
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300 py-4"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a
          href="#top"
          style={{ color: "var(--lt-primary)", fontWeight: 700, fontSize: "1.25rem" }}
        >
          {copy.navbar.brand}
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((n) => (
            <a
              key={n.href}
              href={n.href}
              style={{ color: "var(--lt-muted)", fontSize: "0.875rem" }}
              className="hover:opacity-70 transition-opacity"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href={copy.hero.whatsapp}
          target="_blank"
          rel="noopener"
          style={{ backgroundColor: "var(--lt-accent)", color: "var(--lt-btn-text)" }}
          className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90"
        >
          {copy.hero.ctaText}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <button
          onClick={() => setOpen(true)}
          style={{ color: "var(--lt-primary)" }}
          className="md:hidden p-2"
          aria-label="Menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside
            style={{ backgroundColor: "var(--lt-surface)" }}
            className="absolute right-0 top-0 h-full w-72 shadow-2xl flex flex-col"
          >
            <div
              style={{ borderBottom: "1px solid var(--lt-border)" }}
              className="flex items-center justify-between p-5"
            >
              <span style={{ color: "var(--lt-primary)", fontWeight: 700 }}>
                {copy.navbar.brand}
              </span>
              <button onClick={() => setOpen(false)} style={{ color: "var(--lt-muted)" }}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col p-5 gap-4">
              {navLinks.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  style={{ color: "var(--lt-text)", fontSize: "1.125rem", fontWeight: 500 }}
                  className="hover:opacity-70 transition-opacity"
                >
                  {n.label}
                </a>
              ))}
              <a
                href={copy.hero.whatsapp}
                target="_blank"
                rel="noopener"
                style={{ backgroundColor: "var(--lt-accent)", color: "var(--lt-btn-text)" }}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
              >
                {copy.hero.ctaText}
              </a>
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}

// ── Hero ────────────────────────────────────────────────────────

function HeroSection({ copy, images }: { copy: LandingCopy; images: LandingImages }) {
  return (
    <section
      id="top"
      style={{ backgroundColor: "var(--lt-hero-bg)", minHeight: "100svh" }}
      className="relative flex items-center pt-20"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.h1
            variants={fadeUp}
            style={{ color: "var(--lt-primary)", lineHeight: 1.1 }}
            className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-balance"
          >
            {copy.hero.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-muted)" }}
            className="mt-6 text-lg leading-relaxed max-w-lg"
          >
            {copy.hero.subheadline}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href={copy.hero.whatsapp}
              target="_blank"
              rel="noopener"
              style={{ backgroundColor: "var(--lt-accent)", color: "var(--lt-btn-text)" }}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg"
            >
              <MessageCircle className="h-4 w-4" />
              {copy.hero.ctaText}
            </a>
            <a
              href="#servicos"
              style={{ border: "1.5px solid var(--lt-border)", color: "var(--lt-muted)" }}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium hover:opacity-70 transition-opacity"
            >
              Ver Serviços
              <ChevronDown className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>

        {images.hero ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              style={{ borderRadius: "2rem", overflow: "hidden", aspectRatio: "4/5" }}
              className="shadow-2xl"
            >
              <img
                src={images.hero}
                alt="Hero"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              borderRadius: "2rem",
              border: "2px dashed var(--lt-border)",
              backgroundColor: "var(--lt-card)",
              aspectRatio: "4/5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="hidden lg:flex flex-col gap-2"
          >
            <span style={{ color: "var(--lt-muted)", fontSize: "0.875rem" }}>
              Foto do hero
            </span>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ── Differentials ───────────────────────────────────────────────

function DifferentialsSection({ copy }: { copy: LandingCopy }) {
  const iconMap: Record<string, React.ElementType> = {
    star: Star,
    users: Users,
    award: Award,
    clock: Clock,
    phone: Phone,
    mail: Mail,
    "map-pin": MapPin,
  };

  return (
    <section
      id="diferenciais"
      style={{ backgroundColor: "var(--lt-surface)" }}
      className="py-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-4 gap-5"
        >
          {copy.differentials.map((d, i) => {
            const Icon = iconMap[d.icon] ?? Star;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                style={{
                  backgroundColor: "var(--lt-card)",
                  border: "1px solid var(--lt-border)",
                  borderRadius: "1rem",
                }}
                className="p-6 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--lt-accent)",
                    opacity: 0.12,
                    borderRadius: "0.75rem",
                  }}
                  className="h-12 w-12 mx-auto mb-3 flex items-center justify-center relative"
                >
                  <Icon
                    className="h-6 w-6 absolute"
                    style={{ color: "var(--lt-accent)", opacity: 1 }}
                  />
                </div>
                <p
                  style={{ color: "var(--lt-accent)", fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}
                >
                  {d.value}
                  <span style={{ fontSize: "0.875rem", marginLeft: "2px" }}>{d.unit}</span>
                </p>
                <p style={{ color: "var(--lt-muted)", fontSize: "0.8rem", marginTop: "4px" }}>
                  {d.title}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ── About ───────────────────────────────────────────────────────

function AboutSection({ copy, images }: { copy: LandingCopy; images: LandingImages }) {
  return (
    <section
      id="sobre"
      style={{ backgroundColor: "var(--lt-bg)" }}
      className="py-24"
    >
      <div className="mx-auto max-w-6xl px-5 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {images.about ? (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ borderRadius: "2rem", overflow: "hidden", aspectRatio: "4/5" }}
            className="shadow-xl"
          >
            <img src={images.about} alt="Sobre" className="h-full w-full object-cover" />
          </motion.div>
        ) : (
          <div
            style={{
              borderRadius: "2rem",
              border: "2px dashed var(--lt-border)",
              backgroundColor: "var(--lt-card)",
              aspectRatio: "4/5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "var(--lt-muted)", fontSize: "0.875rem" }}>Foto sobre</span>
          </div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-accent)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}
          >
            Sobre
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{ color: "var(--lt-primary)", lineHeight: 1.15 }}
            className="mt-3 text-3xl md:text-4xl font-bold text-balance"
          >
            {copy.about.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-muted)" }}
            className="mt-6 text-base leading-relaxed whitespace-pre-line"
          >
            {copy.about.text}
          </motion.p>
          <motion.a
            variants={fadeUp}
            href={copy.contact.whatsapp}
            target="_blank"
            rel="noopener"
            style={{ backgroundColor: "var(--lt-accent)", color: "var(--lt-btn-text)" }}
            className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="h-4 w-4" />
            Entre em contato
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// ── Services ────────────────────────────────────────────────────

function ServicesSection({ copy }: { copy: LandingCopy }) {
  return (
    <section id="servicos" style={{ backgroundColor: "var(--lt-surface)" }} className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-accent)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}
          >
            Serviços
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{ color: "var(--lt-primary)" }}
            className="mt-3 text-3xl md:text-4xl font-bold"
          >
            O que ofereço
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {copy.services.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              style={{
                backgroundColor: "var(--lt-card)",
                border: "1px solid var(--lt-border)",
                borderRadius: "1.25rem",
              }}
              className="p-7 hover:shadow-lg transition-shadow group"
            >
              <div
                style={{
                  width: "2.5rem",
                  height: "4px",
                  backgroundColor: "var(--lt-accent)",
                  borderRadius: "9999px",
                  marginBottom: "1.25rem",
                  transition: "width 0.3s",
                }}
                className="group-hover:w-16"
              />
              <h3
                style={{ color: "var(--lt-primary)", fontWeight: 600, fontSize: "1.125rem" }}
              >
                {s.title}
              </h3>
              <p
                style={{ color: "var(--lt-muted)", fontSize: "0.875rem", marginTop: "0.5rem", lineHeight: 1.6 }}
              >
                {s.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── Testimonials ────────────────────────────────────────────────

function TestimonialsSection({ copy }: { copy: LandingCopy }) {
  return (
    <section id="depoimentos" style={{ backgroundColor: "var(--lt-bg)" }} className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-accent)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}
          >
            Depoimentos
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{ color: "var(--lt-primary)" }}
            className="mt-3 text-3xl md:text-4xl font-bold"
          >
            O que dizem sobre mim
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {copy.testimonials.map((t, i) => (
            <motion.figure
              key={i}
              variants={fadeUp}
              style={{
                backgroundColor: "var(--lt-surface)",
                border: "1px solid var(--lt-border)",
                borderRadius: "1.25rem",
              }}
              className="p-7 flex flex-col"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" style={{ color: "var(--lt-accent)" }} />
                ))}
              </div>
              <blockquote
                style={{ color: "var(--lt-text)", fontSize: "0.9375rem", lineHeight: 1.65, flex: 1 }}
              >
                "{t.text}"
              </blockquote>
              <figcaption
                style={{ borderTop: "1px solid var(--lt-border)" }}
                className="mt-5 pt-5 flex items-center gap-3"
              >
                <div
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "9999px",
                    backgroundColor: "var(--lt-accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--lt-btn-text)",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    flexShrink: 0,
                  }}
                >
                  {t.name
                    .split(" ")
                    .slice(0, 2)
                    .map((p) => p[0])
                    .join("")}
                </div>
                <div>
                  <p style={{ color: "var(--lt-primary)", fontWeight: 600, fontSize: "0.875rem" }}>
                    {t.name}
                  </p>
                  {t.role && (
                    <p style={{ color: "var(--lt-muted)", fontSize: "0.75rem" }}>{t.role}</p>
                  )}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── FAQ ─────────────────────────────────────────────────────────

function FaqSection({ copy }: { copy: LandingCopy }) {
  return (
    <section id="faq" style={{ backgroundColor: "var(--lt-surface)" }} className="py-24">
      <div className="mx-auto max-w-3xl px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-12"
        >
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-accent)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}
          >
            Perguntas Frequentes
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{ color: "var(--lt-primary)" }}
            className="mt-3 text-3xl md:text-4xl font-bold"
          >
            Dúvidas comuns
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            backgroundColor: "var(--lt-card)",
            border: "1px solid var(--lt-border)",
            borderRadius: "1.25rem",
            overflow: "hidden",
          }}
        >
          <Accordion type="single" collapsible>
            {copy.faq.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                style={{ borderBottom: i < copy.faq.length - 1 ? "1px solid var(--lt-border)" : "none" }}
                className="px-6"
              >
                <AccordionTrigger
                  style={{ color: "var(--lt-primary)", fontWeight: 500 }}
                  className="hover:no-underline text-left py-5"
                >
                  {f.question}
                </AccordionTrigger>
                <AccordionContent
                  style={{ color: "var(--lt-muted)", lineHeight: 1.65 }}
                  className="pb-5"
                >
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

// ── Location ────────────────────────────────────────────────────

function LocationSection({ copy }: { copy: LandingCopy }) {
  return (
    <section id="localizacao" style={{ backgroundColor: "var(--lt-bg)" }} className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-12"
        >
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-accent)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500 }}
          >
            Localização
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{ color: "var(--lt-primary)" }}
            className="mt-3 text-3xl md:text-4xl font-bold"
          >
            Onde estamos
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ color: "var(--lt-muted)" }}
            className="mt-3 flex items-center justify-center gap-1.5"
          >
            <MapPin className="h-4 w-4" />
            {copy.location.address}
          </motion.p>
        </motion.div>

        {copy.location.mapUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              borderRadius: "1.25rem",
              overflow: "hidden",
              border: "1px solid var(--lt-border)",
              aspectRatio: "21/9",
            }}
            className="shadow-lg"
          >
            <iframe
              src={copy.location.mapUrl}
              title="Mapa"
              width="100%"
              height="100%"
              loading="lazy"
              className="w-full h-full"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ── Contact ─────────────────────────────────────────────────────

function ContactSection({ copy }: { copy: LandingCopy }) {
  return (
    <section
      id="contato"
      style={{ backgroundColor: "var(--lt-primary)", color: "var(--lt-bg)" }}
      className="py-24"
    >
      <div className="mx-auto max-w-4xl px-5 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold"
        >
          Pronto para começar?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ opacity: 0.7 }}
          className="mt-5 text-lg max-w-2xl mx-auto"
        >
          Entre em contato agora e tire todas as suas dúvidas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-3"
        >
          <a
            href={copy.contact.whatsapp}
            target="_blank"
            rel="noopener"
            style={{ backgroundColor: "var(--lt-accent)", color: "var(--lt-btn-text)" }}
            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          {copy.contact.phone && (
            <a
              href={`tel:${copy.contact.phone.replace(/\D/g, "")}`}
              style={{ border: "1.5px solid currentColor", opacity: 0.7 }}
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium hover:opacity-100 transition-opacity"
            >
              <Phone className="h-4 w-4" />
              {copy.contact.phone}
            </a>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left"
        >
          <InfoCard icon={<MapPin className="h-5 w-5" />} title="Endereço" text={copy.location.address} />
          <InfoCard icon={<Phone className="h-5 w-5" />} title="Telefone" text={copy.contact.phone} />
          <InfoCard icon={<Clock className="h-5 w-5" />} title="Horários" text={copy.contact.hours} />
        </motion.div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div
      style={{ border: "1px solid currentColor", opacity: 0.8, borderRadius: "0.75rem", padding: "1.25rem" }}
    >
      <div style={{ opacity: 0.7, marginBottom: "0.5rem" }}>{icon}</div>
      <p style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", opacity: 0.6 }}>
        {title}
      </p>
      <p style={{ marginTop: "0.35rem", fontSize: "0.875rem", lineHeight: 1.5 }}>{text}</p>
    </div>
  );
}

// ── Footer ──────────────────────────────────────────────────────

function LandingFooter({ copy }: { copy: LandingCopy }) {
  return (
    <footer
      style={{
        backgroundColor: "var(--lt-card)",
        borderTop: "1px solid var(--lt-border)",
        color: "var(--lt-muted)",
      }}
      className="py-6 text-center text-sm"
    >
      <p>© {new Date().getFullYear()} {copy.navbar.brand} — Feito com{" "}
        <span style={{ color: "var(--lt-accent)" }}>beinflux</span>
      </p>
    </footer>
  );
}

// ── WhatsApp float ──────────────────────────────────────────────

function WhatsAppFloat({ whatsapp }: { whatsapp: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 transition-all duration-200"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none" }}
    >
      <MessageCircle className="h-6 w-6 fill-white" />
    </a>
  );
}
