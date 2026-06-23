-- ============================================================
-- beinflux — Configuração do Banco de Dados (Supabase)
-- Execute este script no SQL Editor do seu projeto Supabase
-- ============================================================

-- Tabela de páginas
create table if not exists public.pages (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  template    text not null check (template in ('landing', 'linktree')),
  published   boolean default false,
  copy        jsonb not null default '{}',
  images      jsonb not null default '{}',
  theme       text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Índice no slug para lookup rápido
create index if not exists pages_slug_idx on public.pages (slug);

-- Trigger para atualizar updated_at automaticamente
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists pages_updated_at on public.pages;
create trigger pages_updated_at
  before update on public.pages
  for each row execute procedure public.handle_updated_at();

-- ── RLS (Row Level Security) ─────────────────────────────────
-- Por enquanto desabilitado (admin sem autenticação)
-- Habilite e configure quando adicionar auth
alter table public.pages disable row level security;

-- ── Storage ──────────────────────────────────────────────────
-- Crie o bucket "page-images" no dashboard do Supabase:
-- Storage → New Bucket → Nome: page-images → Public: ON
--
-- Depois configure as políticas de storage no dashboard:
-- Política de INSERT: authenticated (ou: true para acesso total)
-- Política de SELECT: true (público para leitura)

-- ============================================================
-- Dados de exemplo para testar
-- ============================================================

insert into public.pages (slug, template, published, copy, images, theme) values
(
  'exemplo-landing',
  'landing',
  true,
  '{
    "meta": {"title": "Dr. Exemplo", "description": "Site de exemplo"},
    "navbar": {"brand": "Dr. Exemplo"},
    "hero": {
      "headline": "Cuidado especializado para você",
      "subheadline": "Atendimento humanizado e tecnologia de ponta.",
      "ctaText": "Agendar Consulta",
      "whatsapp": "https://wa.me/5511999999999"
    },
    "differentials": [
      {"icon": "award", "title": "Experiência", "value": "15", "unit": "anos"},
      {"icon": "users", "title": "Pacientes", "value": "2000", "unit": "+"},
      {"icon": "star", "title": "Avaliação", "value": "5,0", "unit": "⭐"},
      {"icon": "clock", "title": "Horários", "value": "Seg–Sex", "unit": "08h–18h"}
    ],
    "about": {
      "title": "Sobre o Dr. Exemplo",
      "text": "Profissional com vasta experiência na área de saúde, dedicado ao cuidado integral dos pacientes."
    },
    "services": [
      {"title": "Consulta", "description": "Atendimento completo e personalizado."},
      {"title": "Exames", "description": "Solicitação e análise de exames."},
      {"title": "Acompanhamento", "description": "Retornos e monitoramento contínuo."}
    ],
    "testimonials": [
      {"name": "Maria S.", "text": "Excelente profissional, muito atencioso!", "rating": 5, "role": "Paciente"},
      {"name": "João P.", "text": "Super recomendo, resultado incrível.", "rating": 5, "role": "Paciente"}
    ],
    "faq": [
      {"question": "Como agendar?", "answer": "Pelo WhatsApp ou pelo formulário de contato."},
      {"question": "Aceita plano de saúde?", "answer": "Sim, consulte quais planos são aceitos."}
    ],
    "location": {
      "address": "Rua Exemplo, 123 — Centro, São Paulo – SP",
      "mapUrl": "https://www.google.com/maps?q=São+Paulo,+SP&output=embed"
    },
    "contact": {
      "phone": "(11) 99999-9999",
      "email": "contato@exemplo.com",
      "whatsapp": "https://wa.me/5511999999999",
      "hours": "Seg a Sex · 08h–18h"
    }
  }',
  '{}',
  'elegant-light'
),
(
  'exemplo-links',
  'linktree',
  true,
  '{
    "name": "João Criador",
    "bio": "Designer & desenvolvedor. Criando coisas bonitas na internet.",
    "primaryColor": "#7C3AED",
    "bgColor": "#0F0F0F",
    "links": [
      {"title": "Meu Portfólio", "url": "https://example.com", "icon": "globe"},
      {"title": "Instagram", "url": "https://instagram.com", "icon": "instagram"},
      {"title": "YouTube", "url": "https://youtube.com", "icon": "youtube"},
      {"title": "WhatsApp", "url": "https://wa.me/5511999999999", "icon": "message-circle"}
    ]
  }',
  '{}',
  null
)
on conflict (slug) do nothing;
