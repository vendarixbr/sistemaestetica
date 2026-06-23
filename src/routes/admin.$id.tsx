import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { getPage, updatePage } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { LandingForm } from "@/components/LandingForm";
import { LinktreeForm } from "@/components/LinktreeForm";
import type { LandingCopy, LandingImages, LinktreeCopy, LinktreeImages } from "@/lib/types";

export const Route = createFileRoute("/admin/$id")({
  component: AdminEdit,
});

function AdminEdit() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: page, isLoading, error } = useQuery({
    queryKey: ["page", id],
    queryFn: () => getPage(id),
  });

  async function handleSave(data: {
    slug: string;
    published: boolean;
    copy: LandingCopy | LinktreeCopy;
    images: LandingImages | LinktreeImages;
    theme?: string | null;
  }) {
    try {
      await updatePage(id, {
        slug: data.slug,
        published: data.published,
        copy: data.copy,
        images: data.images,
        theme: data.theme,
      });
      queryClient.invalidateQueries({ queryKey: ["pages"] });
      queryClient.invalidateQueries({ queryKey: ["page", id] });
      toast.success("Página salva com sucesso!");
      navigate({ to: "/admin" });
    } catch (e: any) {
      toast.error(e?.message ?? "Erro ao salvar página");
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900" />
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <p className="text-zinc-500">Página não encontrada.</p>
        <Link to="/admin" className="mt-4">
          <Button variant="outline">Voltar ao painel</Button>
        </Link>
      </div>
    );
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
          Editando: <span className="text-zinc-500 font-normal">/{page.slug}</span>
        </h1>
      </div>

      {/* Form */}
      {page.template === "landing" && (
        <LandingForm
          initialCopy={page.copy as LandingCopy}
          initialImages={(page.images as LandingImages) ?? {}}
          initialTheme={page.theme ?? "elegant-light"}
          initialPublished={page.published}
          initialSlug={page.slug}
          onSave={async (data) => {
            await handleSave({
              slug: data.slug,
              published: data.published,
              copy: data.copy,
              images: data.images,
              theme: data.theme,
            });
          }}
        />
      )}

      {page.template === "linktree" && (
        <LinktreeForm
          initialCopy={page.copy as LinktreeCopy}
          initialImages={(page.images as LinktreeImages) ?? {}}
          initialPublished={page.published}
          initialSlug={page.slug}
          onSave={async (data) => {
            await handleSave({
              slug: data.slug,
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
