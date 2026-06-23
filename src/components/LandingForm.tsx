import { useCallback, useRef, useState } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { Plus, Trash2, Upload, Eye, EyeOff, GripVertical, Monitor, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LandingTemplate } from "@/components/templates/SiteCompleto/LandingTemplate";
import { themes } from "@/lib/themes";
import { uploadImage } from "@/lib/supabase";
import { toast } from "sonner";
import type { LandingCopy, LandingImages } from "@/lib/types";

interface FormData {
  slug: string;
  published: boolean;
  theme: string;
  copy: LandingCopy;
  images: LandingImages;
}

interface LandingFormProps {
  initialCopy: LandingCopy;
  initialImages: LandingImages;
  initialTheme: string;
  initialPublished: boolean;
  initialSlug: string;
  onSave: (data: FormData) => Promise<void>;
}

export function LandingForm({
  initialCopy,
  initialImages,
  initialTheme,
  initialPublished,
  initialSlug,
  onSave,
}: LandingFormProps) {
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [uploadingAbout, setUploadingAbout] = useState(false);
  const heroInputRef = useRef<HTMLInputElement>(null);
  const aboutInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FormData>({
    defaultValues: {
      slug: initialSlug,
      published: initialPublished,
      theme: initialTheme,
      copy: initialCopy,
      images: initialImages,
    },
  });

  const { register, control, watch, setValue, handleSubmit } = form;

  const differentials = useFieldArray({ control, name: "copy.differentials" });
  const services = useFieldArray({ control, name: "copy.services" });
  const testimonials = useFieldArray({ control, name: "copy.testimonials" });
  const faqItems = useFieldArray({ control, name: "copy.faq" });

  const currentValues = watch();

  const handleUpload = useCallback(
    async (
      file: File,
      field: "images.hero" | "images.about",
      setUploading: (v: boolean) => void,
    ) => {
      setUploading(true);
      try {
        const path = `${currentValues.slug || "draft"}/${field.replace("images.", "")}-${Date.now()}.${file.name.split(".").pop()}`;
        const url = await uploadImage(file, path);
        setValue(field, url);
        toast.success("Imagem enviada!");
      } catch {
        toast.error("Erro ao enviar imagem");
      } finally {
        setUploading(false);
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
                placeholder="minha-pagina"
                className="h-7 text-sm border-0 bg-zinc-100 rounded px-2 w-40 focus-visible:ring-1"
              />
            </div>
            {slugValue && (
              <a
                href={`/${slugValue}`}
                target="_blank"
                rel="noopener"
                className="text-xs text-violet-600 hover:underline shrink-0"
              >
                Ver página ↗
              </a>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <Label className="text-xs text-zinc-500">Tema</Label>
              <Controller
                control={control}
                name="theme"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-7 text-xs w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {themes.map((t) => (
                        <SelectItem key={t.id} value={t.id} className="text-xs">
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="flex items-center gap-2">
              <Controller
                control={control}
                name="published"
                render={({ field }) => (
                  <Switch
                    id="published"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="scale-90"
                  />
                )}
              />
              <Label htmlFor="published" className="text-xs text-zinc-600 cursor-pointer">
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
        <div className="p-6 max-w-2xl">
          <Tabs defaultValue="meta">
            <TabsList className="flex-wrap h-auto gap-1 mb-6">
              {[
                { value: "meta", label: "Meta" },
                { value: "hero", label: "Hero" },
                { value: "diferenciais", label: "Diferenciais" },
                { value: "sobre", label: "Sobre" },
                { value: "servicos", label: "Serviços" },
                { value: "depoimentos", label: "Depoimentos" },
                { value: "faq", label: "FAQ" },
                { value: "localizacao", label: "Localização" },
                { value: "contato", label: "Contato" },
              ].map((t) => (
                <TabsTrigger key={t.value} value={t.value} className="text-xs">
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* META */}
            <TabsContent value="meta" className="space-y-4">
              <SectionTitle>Metadados da Página</SectionTitle>
              <Field label="Título da aba (SEO)">
                <Input {...register("copy.meta.title")} placeholder="Meu Site" />
              </Field>
              <Field label="Descrição (SEO)">
                <Textarea {...register("copy.meta.description")} rows={3} placeholder="Breve descrição da página" />
              </Field>
              <Field label="Nome do site / marca">
                <Input {...register("copy.navbar.brand")} placeholder="Meu Site" />
              </Field>
            </TabsContent>

            {/* HERO */}
            <TabsContent value="hero" className="space-y-4">
              <SectionTitle>Seção Hero</SectionTitle>
              <Field label="Título principal">
                <Input {...register("copy.hero.headline")} placeholder="Título impactante" />
              </Field>
              <Field label="Subtítulo">
                <Textarea {...register("copy.hero.subheadline")} rows={3} placeholder="Subtítulo persuasivo" />
              </Field>
              <Field label="Texto do botão CTA">
                <Input {...register("copy.hero.ctaText")} placeholder="Fale Conosco" />
              </Field>
              <Field label="Link WhatsApp">
                <Input {...register("copy.hero.whatsapp")} placeholder="https://wa.me/5511999999999" />
              </Field>
              <Field label="Imagem do Hero">
                <ImageUpload
                  currentUrl={watch("images.hero")}
                  uploading={uploadingHero}
                  inputRef={heroInputRef}
                  onFileChange={(f) => handleUpload(f, "images.hero", setUploadingHero)}
                  onClear={() => setValue("images.hero", undefined)}
                />
              </Field>
            </TabsContent>

            {/* DIFERENCIAIS */}
            <TabsContent value="diferenciais" className="space-y-4">
              <SectionTitle>Diferenciais / KPIs</SectionTitle>
              {differentials.fields.map((field, i) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-zinc-200 bg-white p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-500">Item {i + 1}</span>
                    {differentials.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-red-400"
                        onClick={() => differentials.remove(i)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Valor">
                      <Input {...register(`copy.differentials.${i}.value`)} placeholder="10" />
                    </Field>
                    <Field label="Unidade">
                      <Input {...register(`copy.differentials.${i}.unit`)} placeholder="anos" />
                    </Field>
                  </div>
                  <Field label="Título">
                    <Input {...register(`copy.differentials.${i}.title`)} placeholder="Experiência" />
                  </Field>
                  <Field label="Ícone (star, users, award, clock)">
                    <Input {...register(`copy.differentials.${i}.icon`)} placeholder="star" />
                  </Field>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2 w-full"
                onClick={() =>
                  differentials.append({ icon: "star", title: "Novo item", value: "0", unit: "" })
                }
              >
                <Plus className="h-4 w-4" />
                Adicionar diferencial
              </Button>
            </TabsContent>

            {/* SOBRE */}
            <TabsContent value="sobre" className="space-y-4">
              <SectionTitle>Seção Sobre</SectionTitle>
              <Field label="Título da seção">
                <Input {...register("copy.about.title")} placeholder="Sobre Mim" />
              </Field>
              <Field label="Texto">
                <Textarea {...register("copy.about.text")} rows={6} placeholder="Conte sua história..." />
              </Field>
              <Field label="Foto de perfil">
                <ImageUpload
                  currentUrl={watch("images.about")}
                  uploading={uploadingAbout}
                  inputRef={aboutInputRef}
                  onFileChange={(f) => handleUpload(f, "images.about", setUploadingAbout)}
                  onClear={() => setValue("images.about", undefined)}
                />
              </Field>
            </TabsContent>

            {/* SERVIÇOS */}
            <TabsContent value="servicos" className="space-y-4">
              <SectionTitle>Serviços</SectionTitle>
              {services.fields.map((field, i) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-zinc-200 bg-white p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-500">Serviço {i + 1}</span>
                    {services.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-red-400"
                        onClick={() => services.remove(i)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                  <Field label="Nome do serviço">
                    <Input {...register(`copy.services.${i}.title`)} placeholder="Serviço" />
                  </Field>
                  <Field label="Descrição">
                    <Textarea {...register(`copy.services.${i}.description`)} rows={2} placeholder="Descrição breve" />
                  </Field>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2 w-full"
                onClick={() => services.append({ title: "Novo Serviço", description: "" })}
              >
                <Plus className="h-4 w-4" />
                Adicionar serviço
              </Button>
            </TabsContent>

            {/* DEPOIMENTOS */}
            <TabsContent value="depoimentos" className="space-y-4">
              <SectionTitle>Depoimentos</SectionTitle>
              {testimonials.fields.map((field, i) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-zinc-200 bg-white p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-500">Depoimento {i + 1}</span>
                    {testimonials.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-red-400"
                        onClick={() => testimonials.remove(i)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Nome">
                      <Input {...register(`copy.testimonials.${i}.name`)} placeholder="Maria Silva" />
                    </Field>
                    <Field label="Cargo / Papel">
                      <Input {...register(`copy.testimonials.${i}.role`)} placeholder="Cliente" />
                    </Field>
                  </div>
                  <Field label="Depoimento">
                    <Textarea {...register(`copy.testimonials.${i}.text`)} rows={3} placeholder="O que a pessoa disse..." />
                  </Field>
                  <Field label="Nota (1–5)">
                    <Input
                      type="number"
                      min={1}
                      max={5}
                      {...register(`copy.testimonials.${i}.rating`, { valueAsNumber: true })}
                    />
                  </Field>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2 w-full"
                onClick={() => testimonials.append({ name: "Nome", text: "", rating: 5 })}
              >
                <Plus className="h-4 w-4" />
                Adicionar depoimento
              </Button>
            </TabsContent>

            {/* FAQ */}
            <TabsContent value="faq" className="space-y-4">
              <SectionTitle>FAQ — Perguntas Frequentes</SectionTitle>
              {faqItems.fields.map((field, i) => (
                <div
                  key={field.id}
                  className="rounded-lg border border-zinc-200 bg-white p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-500">Pergunta {i + 1}</span>
                    {faqItems.fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-red-400"
                        onClick={() => faqItems.remove(i)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                  <Field label="Pergunta">
                    <Input {...register(`copy.faq.${i}.question`)} placeholder="Como funciona?" />
                  </Field>
                  <Field label="Resposta">
                    <Textarea {...register(`copy.faq.${i}.answer`)} rows={3} placeholder="Resposta detalhada" />
                  </Field>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2 w-full"
                onClick={() => faqItems.append({ question: "Nova pergunta?", answer: "" })}
              >
                <Plus className="h-4 w-4" />
                Adicionar pergunta
              </Button>
            </TabsContent>

            {/* LOCALIZAÇÃO */}
            <TabsContent value="localizacao" className="space-y-4">
              <SectionTitle>Localização</SectionTitle>
              <Field label="Endereço completo">
                <Input {...register("copy.location.address")} placeholder="Rua Exemplo, 123 — Cidade, Estado" />
              </Field>
              <Field label="URL do mapa embed (Google Maps)">
                <Input
                  {...register("copy.location.mapUrl")}
                  placeholder="https://www.google.com/maps?q=...&output=embed"
                />
              </Field>
              <p className="text-xs text-zinc-400">
                No Google Maps, clique em Compartilhar → Incorporar mapa → copie a URL do src.
              </p>
            </TabsContent>

            {/* CONTATO */}
            <TabsContent value="contato" className="space-y-4">
              <SectionTitle>Contato</SectionTitle>
              <Field label="Telefone">
                <Input {...register("copy.contact.phone")} placeholder="(11) 99999-9999" />
              </Field>
              <Field label="E-mail">
                <Input {...register("copy.contact.email")} placeholder="contato@exemplo.com" type="email" />
              </Field>
              <Field label="Link WhatsApp">
                <Input {...register("copy.contact.whatsapp")} placeholder="https://wa.me/5511999999999" />
              </Field>
              <Field label="Horário de atendimento">
                <Input {...register("copy.contact.hours")} placeholder="Seg a Sex · 09h–18h" />
              </Field>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Preview column — desktop always visible, mobile toggle */}
      <div
        className={`${showPreview ? "block" : "hidden"} lg:block w-full lg:w-[480px] xl:w-[560px] border-l border-zinc-200 overflow-auto bg-white relative`}
      >
        <div className="sticky top-0 z-10 bg-white border-b border-zinc-200 px-4 py-2 flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-500">Pré-visualização</span>
          <div className="flex items-center gap-2">
            <Monitor className="h-4 w-4 text-zinc-400" />
            <span className="text-xs text-zinc-400">Live</span>
          </div>
        </div>
        <div className="overflow-auto" style={{ zoom: 0.5, transformOrigin: "top left", height: "200%" }}>
          <LandingTemplate
            copy={currentValues.copy}
            images={currentValues.images ?? {}}
            theme={currentValues.theme}
          />
        </div>
      </div>
    </form>
  );
}

// ── Helpers ──────────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-base font-semibold text-zinc-800 pb-2 border-b border-zinc-100">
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

interface ImageUploadProps {
  currentUrl?: string;
  uploading: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onFileChange: (file: File) => void;
  onClear: () => void;
}

function ImageUpload({ currentUrl, uploading, inputRef, onFileChange, onClear }: ImageUploadProps) {
  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileChange(file);
        }}
      />
      {currentUrl ? (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-zinc-200">
          <img src={currentUrl} alt="Preview" className="h-full w-full object-cover" />
          <button
            type="button"
            onClick={onClear}
            className="absolute top-2 right-2 h-6 w-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-28 rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50 hover:bg-zinc-100 transition-colors flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-zinc-600"
        >
          <Upload className="h-5 w-5" />
          <span className="text-xs">{uploading ? "Enviando…" : "Clique para fazer upload"}</span>
        </button>
      )}
    </div>
  );
}
