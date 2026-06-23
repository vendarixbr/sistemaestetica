import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Plus,
  Globe,
  Link2,
  Eye,
  Pencil,
  Trash2,
  ExternalLink,
  FileText,
} from "lucide-react";
import { listPages, deletePage } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Page } from "@/lib/types";

export const Route = createFileRoute("/admin/")({
  component: AdminIndex,
});

function AdminIndex() {
  const { data: pages = [], isLoading } = useQuery({
    queryKey: ["pages"],
    queryFn: listPages,
  });

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Minhas Páginas</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {pages.length} {pages.length === 1 ? "página criada" : "páginas criadas"}
          </p>
        </div>
        <Link to="/admin/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nova Página
          </Button>
        </Link>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded-xl bg-zinc-100 animate-pulse" />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && pages.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="h-16 w-16 rounded-2xl bg-zinc-100 flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-zinc-400" />
          </div>
          <h2 className="text-lg font-semibold text-zinc-800">Nenhuma página ainda</h2>
          <p className="text-sm text-zinc-500 mt-2 max-w-xs">
            Crie sua primeira página escolhendo um dos templates disponíveis.
          </p>
          <Link to="/admin/new" className="mt-6">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Criar primeira página
            </Button>
          </Link>
        </div>
      )}

      {/* Grid */}
      {!isLoading && pages.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pages.map((page) => (
            <PageCard key={page.id} page={page} />
          ))}
        </div>
      )}
    </div>
  );
}

function PageCard({ page }: { page: Page }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: remove, isPending: isDeleting } = useMutation({
    mutationFn: () => deletePage(page.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pages"] });
      toast.success("Página removida com sucesso");
    },
    onError: () => toast.error("Erro ao remover página"),
  });

  return (
    <div className="group relative rounded-xl border border-zinc-200 bg-white p-5 hover:border-zinc-300 hover:shadow-sm transition-all">
      {/* Template badge */}
      <div className="flex items-center justify-between mb-4">
        {page.template === "landing" ? (
          <Badge className="gap-1.5 bg-violet-100 text-violet-700 hover:bg-violet-100 border-0">
            <Globe className="h-3 w-3" />
            Site Completo
          </Badge>
        ) : (
          <Badge className="gap-1.5 bg-cyan-100 text-cyan-700 hover:bg-cyan-100 border-0">
            <Link2 className="h-3 w-3" />
            Linktree
          </Badge>
        )}
        <Badge
          variant={page.published ? "default" : "secondary"}
          className={page.published ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0" : ""}
        >
          {page.published ? "Publicado" : "Rascunho"}
        </Badge>
      </div>

      {/* Slug */}
      <p className="font-semibold text-zinc-900 truncate">/{page.slug}</p>
      <p className="text-xs text-zinc-400 mt-1">
        Criado em {new Date(page.created_at).toLocaleDateString("pt-BR")}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-100">
        <Link to="/admin/$id" params={{ id: page.id }} className="flex-1">
          <Button size="sm" variant="outline" className="w-full gap-1.5">
            <Pencil className="h-3.5 w-3.5" />
            Editar
          </Button>
        </Link>

        {page.published && (
          <a href={`/${page.slug}`} target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="outline" className="gap-1.5">
              <Eye className="h-3.5 w-3.5" />
              Ver
            </Button>
          </a>
        )}

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50 px-2">
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remover página?</AlertDialogTitle>
              <AlertDialogDescription>
                A página <strong>/{page.slug}</strong> será removida permanentemente. Esta ação não pode ser desfeita.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => remove()}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700"
              >
                {isDeleting ? "Removendo..." : "Remover"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
