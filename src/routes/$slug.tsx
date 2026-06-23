import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getPageBySlug } from "@/lib/supabase";
import { LandingTemplate } from "@/components/templates/SiteCompleto/LandingTemplate";
import { LinktreeTemplate } from "@/components/templates/Linktree/LinktreeTemplate";
import type { LandingCopy, LandingImages, LinktreeCopy, LinktreeImages } from "@/lib/types";

export const Route = createFileRoute("/$slug")({
  component: PublicPage,
});

function PublicPage() {
  const { slug } = Route.useParams();

  const { data: page, isLoading, error } = useQuery({
    queryKey: ["page-slug", slug],
    queryFn: () => getPageBySlug(slug),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
        <h1 className="text-6xl font-bold text-gray-900">404</h1>
        <p className="mt-4 text-gray-500">Página não encontrada.</p>
      </div>
    );
  }

  if (!page.published) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
        <h1 className="text-2xl font-semibold text-gray-900">Página não disponível</h1>
        <p className="mt-2 text-gray-500">Esta página ainda não foi publicada.</p>
      </div>
    );
  }

  if (page.template === "landing") {
    return (
      <LandingTemplate
        copy={page.copy as LandingCopy}
        images={(page.images as LandingImages) ?? {}}
        theme={page.theme}
      />
    );
  }

  if (page.template === "linktree") {
    return (
      <LinktreeTemplate
        copy={page.copy as LinktreeCopy}
        images={(page.images as LinktreeImages) ?? {}}
      />
    );
  }

  return null;
}
