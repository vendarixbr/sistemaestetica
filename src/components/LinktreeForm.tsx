import { useRef, useState, useCallback } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { Plus, Trash2, Upload, Eye, EyeOff, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LinktreeTemplate } from "@/components/templates/Linktree/LinktreeTemplate";
import { uploadImage } from "@/lib/supabase";
import { toast } from "sonner";
import type { LinktreeCopy, LinktreeImages } from "@/lib/types";

const ICON_OPTIONS = [
  { value: "globe", label: "🌐 Site" },
  { value: "instagram", label: "📸 Instagram" },
  { value: "twitter", label: "🐦 Twitter/X" },
  { value: "youtube", label: "▶️ YouTube" },
  { value: "facebook", label: "📘 Facebook" },
  { value: "linkedin", label: "💼 LinkedIn" },
  { value: "message-circle", label: "💬 WhatsApp" },
  { value: "music", label: "🎵 Música" },
  { value: "shopping", label: "🛍️ Loja" },
  { value: "mail", label: "✉️ E-mail" },
  { value: "phone", label: "📞 Telefone" },
  { value: "link", label: "🔗 Link" },
];

interface FormData {
  slug: string;
  published: boolean;
  copy: LinktreeCopy;
  images: LinktreeImages;
}

interface LinktreeFormProps {
  initialCopy: LinktreeCopy;
  initialImages: LinktreeImages;
  initialPublished: boolean;
  initialSlug: string;
  onSave: (data: FormData) => Promise<void>;
}

export function LinktreeForm({
  initialCopy,
  initialImages,
  initialPublished,
  initialSlug,
  onSave,
}: LinktreeFormProps) {
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FormData>({
    defaultValues: {
      slug: initialSlug,
      published: initialPublished,
      copy: initialCopy,
      images: initialImages,
    },
  });

  const { register, control, watch, setValue, handleSubmit } = form;
  const links = useFieldArray({ control, name: "copy.links" });
  const currentValues = watch();

  const handleAvatarUpload = useCallback(
    async (file: File) => {
      setUploadingAvatar(true);
      try {
        const path = `${currentValues.slug || "draft"}/avatar-${Date.now()}.${file.name.split(".").pop()}`;
        const url = await uploadImage(file, path);
        setValue("images.avatar", url);
        toast.success("Avatar enviado!");
      } catch {
        toast.error("Erro ao enviar avatar");
      } finally {
        setUploadingAvatar(false);
      }
    },
    [currentValues.slug, setValue],
  );

  const onSubmit = async (data: FormData) => {
    if (!data.slug.trim()) {
      toast.error("O slug é obrigatório");
      return;
    }
    setSaving(true);
    try {
      await onSave(data);
    } finally {
      setSaving(false);
    }
  };

  const slugValue = watch("slug");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col lg:flex-row min-h-[calc(100vh-65px)]">
      {/* Form column */}
      <div className="flex-1 overflow-auto bg-zinc-50">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white border-b border-zinc-200 px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Label className="text-xs text-zinc-500 shrink-0">Slug</Label>
            <div className="flex items-center gap-1 text-sm text-zinc-600 min-w-0">
              <span className="text-zinc-400">/</span>
              <Input
                {...register("slug")}
                placeholder="meu-link"
                className="h-7 text-sm border-0 bg-zinc-100 rounded px-2 w-40 focus-visible:ring-1"
              />
            </div>
            {slugValue && (
              <a
                href={`/${slugValue}`}
                target="_blank"
                rel="noopener"
                className="text-xs text-cyan-600 hover:underline shrink-0"
              >
                Ver página ↗
              </a>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <Controller
                control={control}
                name="published"
                render={({ field }) => (
                  <Switch
                    id="lt-published"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="scale-90"
                  />
                )}
              />
              <Label htmlFor="lt-published" className="text-xs text-zinc-600 cursor-pointer">
                {watch("published") ? "Publicado" : "Rascunho"}
              </Label>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5 lg:hidden"
              onClick={() => setShowPreview((v) => !v)}
            >
              {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              Preview
            </Button>

            <Button type="submit" size="sm" disabled={saving} className="min-w-[80px]">
              {saving ? "Salvando…" : "Salvar"}
            </Button>
          </div>
        </div>

        {/* Form body */}
        <div className="p-6 max-w-xl space-y-6">
          {/* Profile section */}
          <section className="space-y-4">
            <SectionTitle>Perfil</SectionTitle>

            <Field label="Foto de perfil">
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleAvatarUpload(file);
                }}
              />
              <div className="flex items-center gap-4">
                <div className="relative">
                  {currentValues.images?.avatar ? (
                    <img
                      src={currentValues.images.avatar}
                      alt="Avatar"
                      className="h-20 w-20 rounded-full object-cover ring-2 ring-zinc-200"
                    />
                  ) : (
                    <div
                      className="h-20 w-20 rounded-full flex items-center justify-center text-2xl font-bold"
                      style={{
                        backgroundColor: currentValues.copy?.primaryColor ?? "#7C3AED",
                        color: "#FFFFFF",
                      }}
                    >
                      {(currentValues.copy?.name?.[0] ?? "?").toUpperCase()}
                    </div>
                  )}
                  {currentValues.images?.avatar && (
                    <button
                      type="button"
                      onClick={() => setValue("images.avatar", undefined)}
                      className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center"
                    >
                      <Trash2 className="h-2.5 w-2.5" />
                    </button>
                  )}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => avatarInputRef.current?.click()}
                  disabled={uploadingAvatar}
                  className="gap-2"
                >
                  <Upload className="h-4 w-4" />
                  {uploadingAvatar ? "Enviando…" : "Upload foto"}
                </Button>
              </div>
            </Field>

            <Field label="Nome">
              <Input {...register("copy.name")} placeholder="Seu nome ou marca" />
            </Field>

            <Field label="Bio">
              <Textarea {...register("copy.bio")} rows={3} placeholder="Uma frase sobre você" />
            </Field>
          </section>

          {/* Colors */}
          <section className="space-y-4">
            <SectionTitle>Cores</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Cor de fundo">
                <div className="flex items-center gap-2">
                  <Controller
                    control={control}
                    name="copy.bgColor"
                    render={({ field }) => (
                      <input
                        type="color"
                        value={field.value ?? "#0F0F0F"}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="h-10 w-10 cursor-pointer rounded border border-zinc-200 p-0.5"
                      />
                    )}
                  />
                  <Input {...register("copy.bgColor")} className="flex-1" placeholder="#0F0F0F" />
                </div>
              </Field>
              <Field label="Cor de destaque (botões)">
                <div className="flex items-center gap-2">
                  <Controller
                    control={control}
                    name="copy.primaryColor"
                    render={({ field }) => (
                      <input
                        type="color"
                        value={field.value ?? "#7C3AED"}
                        onChange={(e) => field.onChange(e.target.value)}
                        className="h-10 w-10 cursor-pointer rounded border border-zinc-200 p-0.5"
                      />
                    )}
                  />
                  <Input {...register("copy.primaryColor")} className="flex-1" placeholder="#7C3AED" />
                </div>
              </Field>
            </div>
          </section>

          {/* Links */}
          <section className="space-y-4">
            <SectionTitle>Links</SectionTitle>
            <div className="space-y-3">
              {links.fields.map((field, i) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-zinc-200 bg-white p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GripVertical className="h-4 w-4 text-zinc-300" />
                      <span className="text-xs font-medium text-zinc-500">Link {i + 1}</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 text-red-400"
                      onClick={() => links.remove(i)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>

                  <Field label="Título do link">
                    <Input {...register(`copy.links.${i}.title`)} placeholder="Instagram" />
                  </Field>

                  <Field label="URL">
                    <Input {...register(`copy.links.${i}.url`)} placeholder="https://..." />
                  </Field>

                  <Field label="Ícone">
                    <Controller
                      control={control}
                      name={`copy.links.${i}.icon`}
                      render={({ field }) => (
                        <Select value={field.value ?? "link"} onValueChange={field.onChange}>
                          <SelectTrigger className="text-sm">
                            <SelectValue placeholder="Selecione um ícone" />
                          </SelectTrigger>
                          <SelectContent>
                            {ICON_OPTIONS.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value} className="text-sm">
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-2 w-full"
              onClick={() => links.append({ title: "Novo Link", url: "https://", icon: "link" })}
            >
              <Plus className="h-4 w-4" />
              Adicionar link
            </Button>
          </section>
        </div>
      </div>

      {/* Preview column */}
      <div
        className={`${showPreview ? "block" : "hidden"} lg:block w-full lg:w-[400px] border-l border-zinc-200 overflow-auto bg-zinc-900 relative`}
      >
        <div className="sticky top-0 z-10 bg-zinc-800 border-b border-zinc-700 px-4 py-2 flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-400">Pré-visualização</span>
          <span className="text-xs text-zinc-500">Live</span>
        </div>
        <LinktreeTemplate
          copy={currentValues.copy}
          images={currentValues.images ?? {}}
        />
      </div>
    </form>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold text-zinc-700 pb-2 border-b border-zinc-100">
      {children}
    </h2>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-zinc-600">{label}</Label>
      {children}
    </div>
  );
}
