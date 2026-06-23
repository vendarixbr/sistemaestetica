import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Globe, Link2, ArrowLeft } from "lucide-react";
import { createPage } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { LandingForm } from "@/components/LandingForm";
import { LinktreeForm } from "@/components/LinktreeForm";
import { defaultLandingCopy, defaultLinktreeCopy } from "@/lib/defaults";
import type { Template } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/new")({
  component: AdminNew,
});

function AdminNew() {
  const navigate = useNavigate();
  const [template, setTemplate] = useState<Template | null>(null);

  async function handleSaveLanding(data: Parameters<typeof createPage>[0]) {
    try {
      await createPage(data);
      toast.success("Página criada com sucesso!");
      navigate({ to: "/admin" });
    } catch (e: any) {
      toast.error(e?.message ?? "Erro ao criar página");
    }
  }

  async function handleSaveLinktree(data: Parameters<typeof createPage>[0]) {
    try {
      await createPage(data);
      toast.success("Página criada com sucesso!");
      navigate({ to: "/admin" });
    } catch (e: any) {
      toast.error(e?.message ?? "Erro ao criar página");
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <Link to="/admin">
          <Button variant="ghost" size="sm" className="gap-2 text-zinc-600">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
        </Link>
        <div className="h-4 w-px bg-zinc-200" />
        <h1 className="font-semibold text-zinc-900">
          {template === null ? "Nova Página" : template === "landing" ? "Site Completo" : "Página de Links"}
        </h1>
      </div>

      {/* Step 1: template selector */}
      {template === null && (
        <div className="p-8 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold text-zinc-900">Escolha o tipo de página</h2>
            <p className="text-zinc-500 mt-2">Selecione o template que melhor se encaixa no seu projeto.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <TemplateCard
              icon={<Globe className="h-8 w-8 text-violet-600" />}
              title="Site Completo"
              description="Landing page profissional com hero, diferenciais, sobre, serviços, depoimentos, FAQ, localização e contato."
              badge="Ideal para médicos, coaches, profissionais"
              color="violet"
              onClick={() => setTemplate("landing")}
            />
            <TemplateCard
              icon={<Link2 className="h-8 w-8 text-cyan-600" />}
              title="Página de Links"
              description="Link-in-bio compacto com foto de perfil, bio e lista de links personalizados com cores e ícones."
              badge="Ideal para redes sociais e criadores"
              color="cyan"
              onClick={() => setTemplate("linktree")}
            />
          </div>
        </div>
      )}

      {/* Step 2: form */}
      {template === "landing" && (
        <LandingForm
          initialCopy={defaultLandingCopy}
          initialImages={{}}
          initialTheme="elegant-light"
          initialPublished={false}
          initialSlug=""
          onSave={async (data) => {
            await handleSaveLanding({
              slug: data.slug,
              template: "landing",
              published: data.published,
              copy: data.copy,
              images: data.images,
              theme: data.theme,
            });
          }}
        />
      )}

      {template === "linktree" && (
        <LinktreeForm
          initialCopy={defaultLinktreeCopy}
          initialImages={{}}
          initialPublished={false}
          initialSlug=""
          onSave={async (data) => {
            await handleSaveLinktree({
              slug: data.slug,
              template: "linktree",
              published: data.published,
              copy: data.copy,
              images: data.images,
            });
          }}
        />
      )}
    </div>
  );
}

interface TemplateCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge: string;
  color: "violet" | "cyan";
  onClick: () => void;
}

function TemplateCard({ icon, title, description, badge, color, onClick }: TemplateCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative text-left rounded-2xl border-2 p-6 transition-all hover:shadow-md",
        color === "violet"
          ? "border-violet-100 hover:border-violet-300 hover:bg-violet-50/30"
          : "border-cyan-100 hover:border-cyan-300 hover:bg-cyan-50/30",
      )}
    >
      <div
        className={cn(
          "inline-flex h-14 w-14 items-center justify-center rounded-xl mb-4",
          color === "violet" ? "bg-violet-100" : "bg-cyan-100",
        )}
      >
        {icon}
      </div>
      <h3 className="font-semibold text-zinc-900 text-lg">{title}</h3>
      <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{description}</p>
      <span
        className={cn(
          "inline-block mt-4 text-xs font-medium px-2.5 py-1 rounded-full",
          color === "violet"
            ? "bg-violet-100 text-violet-700"
            : "bg-cyan-100 text-cyan-700",
        )}
      >
        {badge}
      </span>
    </button>
  );
}
