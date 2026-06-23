import { createClient } from '@supabase/supabase-js'
import type { Page, PageInsert, PageUpdate } from './types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(
  supabaseUrl ?? 'https://placeholder.supabase.co',
  supabaseAnonKey ?? 'placeholder',
)

// ── Pages CRUD ──────────────────────────────────────────────────

export async function listPages(): Promise<Page[]> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data as Page[]
}

export async function getPage(id: string): Promise<Page> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw error
  return data as Page
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()
  if (error) throw error
  return data as Page | null
}

export async function createPage(page: PageInsert): Promise<Page> {
  const { data, error } = await supabase
    .from('pages')
    .insert(page)
    .select()
    .single()
  if (error) throw error
  return data as Page
}

export async function updatePage(id: string, page: PageUpdate): Promise<Page> {
  const { data, error } = await supabase
    .from('pages')
    .update({ ...page, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Page
}

export async function deletePage(id: string): Promise<void> {
  const { error } = await supabase.from('pages').delete().eq('id', id)
  if (error) throw error
}

// ── Storage ──────────────────────────────────────────────────────

export async function uploadImage(file: File, path: string): Promise<string> {
  const { error } = await supabase.storage
    .from('page-images')
    .upload(path, file, { upsert: true })
  if (error) throw error
  const { data } = supabase.storage.from('page-images').getPublicUrl(path)
  return data.publicUrl
}
